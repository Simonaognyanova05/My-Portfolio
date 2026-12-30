import { db } from '../config/firebaseConfig';
import { collection, getDocs } from 'firebase/firestore';

export const defaultAboutDescription = `Computer Science student and Full-Stack Web Developer with a passion for technology and continuous learning.

I am a strong advocate of self-directed learning, believing that curiosity, discipline, and initiative are key drivers of personal and professional growth.

Beyond software development, my interests span finance, investing, psychology, and philosophy — fields that continuously shape my analytical thinking.`;

const legacyAboutDescription = `I have interests in various fields. I am studying Computer Science and working as a full-stack web developer. I am committed to constantly upgrading my skills and prefer self-learning, as this demonstrates genuine desire and discipline.

In my free time, I am also interested in finance and investments, read books on psychology, and explore philosophical issues.`;

const normalizeDescription = (description) => description.trim().replace(/\s+/g, ' ');

export async function getAboutMeInfo() {
    try {
        const q = collection(db, "aboutMe");
        const querySnapshot = await getDocs(q);

        const items = [];
        querySnapshot.forEach((doc) => {
            items.push({ id: doc.id, ...doc.data() });
        });

        // Връща първия (ако е само един документ)
        const item = items[0];
        if (!item) return null;

        // Show the revised biography for legacy content while keeping admin edits editable.
        const description = item.description || '';
        return {
            ...item,
            description: !description.trim() || normalizeDescription(description) === normalizeDescription(legacyAboutDescription)
                ? defaultAboutDescription
                : description,
        };
    } catch (error) {
        console.error("Error while getting aboutMe info: ", error);
        return null;
    }
}
