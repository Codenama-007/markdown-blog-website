// import React from 'r
import AboutSection from "@/components/MainSection"
import ProjectsSection from "@/components/ProjectsSection"

const page = () => {
  return (
    <div>
      <h1 className="text-center text-2xl font-bold my-8">Projects that I will be building </h1>
      <ProjectsSection />
        <AboutSection />
    </div>
  )
}

export default page