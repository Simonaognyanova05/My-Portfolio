const assert = require('node:assert/strict');
const { initializeApp, deleteApp } = require('firebase/app');
const { getAuth, connectAuthEmulator, createUserWithEmailAndPassword } = require('firebase/auth');
const { getFirestore, connectFirestoreEmulator, doc, collection, getDocFromServer, getDocsFromServer, setDoc, deleteDoc, serverTimestamp } = require('firebase/firestore');

const projectId = 'demo-portfolio';
const firestoreHost = process.env.FIRESTORE_EMULATOR_HOST;
const authHost = process.env.FIREBASE_AUTH_EMULATOR_HOST;
if (!firestoreHost || !authHost) throw new Error('Run this check through Firebase emulators:exec.');

const [host, port] = firestoreHost.split(':');
const config = { projectId, apiKey: 'demo-portfolio' };
const apps = [];

async function client(name, signedIn) {
    const app = initializeApp(config, name);
    apps.push(app);
    const db = getFirestore(app);
    connectFirestoreEmulator(db, host, Number(port));
    if (!signedIn) return { db };
    const auth = getAuth(app);
    connectAuthEmulator(auth, `http://${authHost}`, { disableWarnings: true });
    const { user } = await createUserWithEmailAndPassword(auth, `${name}@example.test`, 'test-password');
    return { db, uid: user.uid };
}

function deny(operation) {
    return assert.rejects(operation, { code: 'permission-denied' });
}

async function run() {
    const guest = await client('guest', false);
    const member = await client('member', true);
    const admin = await client('admin', true);
    // The emulator's privileged owner token seeds the allowlist without using live credentials.
    const grant = await fetch(`http://${firestoreHost}/v1/projects/${projectId}/databases/(default)/documents/admins/${admin.uid}`, {
        method: 'PATCH',
        headers: { Authorization: 'Bearer owner', 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields: { label: { stringValue: 'Test admin' } } }),
    });
    assert.ok(grant.ok, `Could not seed admin: ${await grant.text()}`);

    assert.equal((await getDocFromServer(doc(admin.db, 'admins', admin.uid))).exists(), true);
    assert.equal((await getDocFromServer(doc(member.db, 'admins', member.uid))).exists(), false);
    await deny(setDoc(doc(member.db, 'admins', member.uid), { label: 'Not allowed' }));
    await deny(getDocsFromServer(collection(member.db, 'admins')));

    for (const name of ['projects', 'education', 'aboutMe']) {
        const path = [name, 'sample'];
        await deny(setDoc(doc(guest.db, ...path), { title: 'Denied' }));
        await setDoc(doc(admin.db, ...path), { title: 'Public entry' });
        assert.equal((await getDocFromServer(doc(guest.db, ...path))).data().title, 'Public entry');
        await deny(setDoc(doc(member.db, ...path), { title: 'Denied' }));
        await deny(deleteDoc(doc(member.db, ...path)));
        await deleteDoc(doc(admin.db, ...path));
    }

    const message = { name: 'Guest', email: 'guest@example.test', subject: 'Hello', message: 'A contact request.', createdAt: serverTimestamp() };
    await deny(setDoc(doc(guest.db, 'messages', 'invalid'), { ...message, extra: true }));
    const path = ['messages', 'sample'];
    await setDoc(doc(guest.db, ...path), message);
    await deny(getDocFromServer(doc(guest.db, ...path)));
    await deny(getDocsFromServer(collection(member.db, 'messages')));
    await deny(deleteDoc(doc(member.db, ...path)));
    assert.equal((await getDocsFromServer(collection(admin.db, 'messages'))).size, 1);
    await deleteDoc(doc(admin.db, ...path));
}

run().then(() => console.log('Firestore access checks passed.')).catch((error) => {
    console.error(error);
    process.exitCode = 1;
}).finally(() => Promise.all(apps.map(deleteApp)));
