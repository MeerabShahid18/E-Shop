import React, { useState } from "react";
import Header from "../components/Layout/Header";
import styles from "../styles/styles";
import ProfileSidebar from "../components/Profile/ProfileSidebar.jsx";
import ProfileContent from "../components/Profile/ProfileContent.jsx";

const ProfilePage = () => {

  const [active, setActive] = useState(1);

  return (
    <div className="min-h-screen bg-purple-100">

      <Header />

      <div
        className={`
        ${styles.section}
        flex
        flex-col
        md:flex-row
        gap-6
        py-8
        `}
      >

        {/* Sidebar */}
        <div
          className="
          w-full
          md:w-[280px]
          lg:w-[320px]
          md:sticky
          md:top-5
          h-fit
          "
        >
          <ProfileSidebar
            active={active}
            setActive={setActive}
          />
        </div>


        {/* Content */}
        <div
          className="
          flex-1
          w-full
          "
        >
          <ProfileContent active={active}/>
        </div>


      </div>

    </div>
  );
};

export default ProfilePage;