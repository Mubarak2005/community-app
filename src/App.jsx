import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import ContributionTypes from "./components/ContributionTypes";
import ContributorForm from "./components/ContributorForm";
import VolunteerForm from "./components/VolunteerForm";
import UpcomingContributions from "./components/UpcomingContributions";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import AdminDashboard from "./components/AdminDashboard";
import Footer from "./components/Footer";
import AdminLogin from "./components/AdminLogin";

export default function App() {
  const [page, setPage] = useState("home");
  const [contributors, setContributors] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
 
  const scrollTo = (id) => setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 50);
 
  const addContributor = (data) => setContributors(p => [data, ...p]);
  const addVolunteer = (data) => setVolunteers(p => [data, ...p]);
 
  if (page === "admin" && !isAdminLoggedIn) {
  return (
    <>
      <Navbar setPage={setPage} page={page} />
      <AdminLogin onLogin={() => setIsAdminLoggedIn(true)} />
    </>
  );
}

if (page === "admin" && isAdminLoggedIn) {
  return (
    <>
      <Navbar setPage={setPage} page={page} />
      <AdminDashboard
        contributors={contributors}
        volunteers={volunteers}
        onBack={() => setPage("home")}
      />
    </>
  );
}
 
  return (
    <>
      <Navbar setPage={setPage} page={page} />
      <main>
        <Hero onContribute={() => scrollTo("contributor-form")} onVolunteer={() => scrollTo("volunteer")} />
        <About />
        <ContributionTypes onContribute={() => scrollTo("contributor-form")} />
        <ContributorForm onSubmit={addContributor} />
        <VolunteerForm onSubmit={addVolunteer} />
        <UpcomingContributions contributors={contributors} />
        <Gallery />
        <Contact />
      </main>
      <Footer setPage={setPage} />
    </>
  );
}