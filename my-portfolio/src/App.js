import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import Header from "./components/Header/Header";
import About from "./components/About/About";
import Services from "./components/Services/Services";
import EducationDetails from "./components/Services/EducationDetails";
import MyWork from "./components/MyWork/MyWork";
import ProjectDetails from "./components/MyWork/ProjectDetails";
import Contact from "./components/Contact";
import Login from "./components/Login";
import AdminEdu from "./components/AdminEdu";
import Logout from "./components/Logout";
import EditEducation from "./components/EditEducation";
import EditAbout from "./components/EditAbout";
import AdminServices from "./components/AdminServices";
import EditProject from "./components/EditProject";
import Messages from "./components/Messages/Messages";
import RequireAdmin from "./components/RequireAdmin";
import { FeedbackProvider } from "./components/Feedback/Feedback";


function App() {
  return (
    <>

      <AuthProvider>
        <FeedbackProvider>

        <div id="page-wraper">
          <Header />
          <Routes>
            <Route path="/" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:eduId" element={<EducationDetails />} />
            <Route path="/my-work" element={<MyWork />} />
            <Route path="/my-work/:projectId" element={<ProjectDetails />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/logout" element={<Logout />} />
            <Route element={<RequireAdmin />}>
              <Route path="/adminEdu" element={<AdminEdu />} />
              <Route path="/editEdu/:eduId" element={<EditEducation />} />
              <Route path="/editProject/:projectId" element={<EditProject />} />
              <Route path="/editAbout" element={<EditAbout />} />
              <Route path="/adminServices" element={<AdminServices />} />
              <Route path="/messages" element={<Messages />} />
            </Route>








          </Routes>
        </div>


        </FeedbackProvider>
      </AuthProvider>
    </>
  );
}

export default App;
