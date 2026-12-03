import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaPython, FaGithub, FaDocker, FaBrain, FaDatabase, FaBolt } from "react-icons/fa";
import { SiScikitlearn, SiLangchain, SiHuggingface, SiStreamlit, SiUnity, SiJira, SiFastapi } from "react-icons/si";

export default function Skills() {
  const [skills] = useState([
    { id: 1, name: "Python", icon: <FaPython size={50} /> },
    { id: 2, name: "scikit-learn", icon: <SiScikitlearn size={50} /> },
    { id: 3, name: "Machine Learning", icon: <FaBrain size={50} /> },
    { id: 4, name: "LangChain / RAG", icon: <SiLangchain size={50} /> },
    { id: 5, name: "ChromaDB", icon: <FaDatabase size={50} /> },
    { id: 6, name: "Fast API", icon: <SiFastapi size={50} /> },
    { id: 7, name: "HuggingFace", icon: <SiHuggingface size={50} /> },
    { id: 8, name: "Streamlit", icon: <SiStreamlit size={50} /> },
    { id: 9, name: "Unity / C#", icon: <SiUnity size={50} /> },
    { id: 10, name: "Git / GitHub", icon: <FaGithub size={50} /> },
    { id: 11, name: "Docker", icon: <FaDocker size={50} /> },
    { id: 12, name: "Jira", icon: <SiJira size={50} /> },
  ]);



  return (
    <div className="mt-3 lg:mt-16 bg-white text-black" id="skills">
      <div className="px-5 lg:px-28">

        {/* TITLE */}
        <motion.h2 className="text-2xl lg:text-4xl text-center font-bold tracking-wide">
          My{" "}
          <span className="text-red-600 drop-shadow-[0_0_6px_rgba(239,68,68,0.4)]">
            Skills
          </span>
        </motion.h2>

        {/* SKILLS */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-5 mt-7 lg:mt-16 place-items-center">
          {skills.map((skill) => (
            <motion.div
              key={skill.id}
              className="
                bg-white border-2 border-black 
                hover:bg-red-600 hover:text-white 
                transition-all duration-300 
                cursor-pointer rounded p-3 
                h-36 w-36 lg:h-44 lg:w-44 
                flex flex-col items-center justify-center gap-5
              "
            >
              {skill.icon}
              <p>{skill.name}</p>
            </motion.div>
          ))}
        </div>

      </div>

      {/* 🔥 EDUCATION */}
      <div className="w-full my-8 py-10 lg:my-16 lg:py-16 bg-white">
        
        <motion.h2 className="text-2xl lg:text-4xl text-center font-bold tracking-wide">
          My{" "}
          <span className="text-red-600 drop-shadow-[0_0_6px_rgba(239,68,68,0.4)]">
            Education
          </span>
        </motion.h2>

        <div className="px-5 lg:px-28 mt-10 space-y-8">

          {/* UNIVERSITY */}
          <div className="border border-gray-300 p-6 rounded-lg hover:border-red-600 transition">
            <h2 className="text-xl lg:text-2xl font-semibold">
              Computer Science (AI) Engineering Student at{" "}
              <span className="text-red-600">University of Tlemcen</span>
            </h2>
            <p className="text-gray-500 mt-3">
              4th year (2026 - 2027). Key modules: machine learning, modeling and simulation.
            </p>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center mt-10">

            <div className="border border-gray-300 p-6 rounded-lg hover:bg-red-600 hover:text-white transition">
              <h2 className="text-3xl font-bold">4</h2>
              <p>Featured Projects</p>
            </div>

            <div className="border border-gray-300 p-6 rounded-lg hover:bg-red-600 hover:text-white transition">
              <h2 className="text-3xl font-bold">4</h2>
              <p>Satisfied Clients</p>
            </div>

            <div className="border border-gray-300 p-6 rounded-lg hover:bg-red-600 hover:text-white transition">
              <h2 className="text-3xl font-bold">AI / ML</h2>
              <p>Focus</p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}