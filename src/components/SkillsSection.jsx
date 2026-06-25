import { useState } from 'react'
import { FiArrowRight } from 'react-icons/fi'
import SkillModal from './SkillModel'
import TagCloud3D from './TagCloud3D'
import Tilt3D from './Tilt3D'
import {
  FaPython, FaReact, FaJs, FaHtml5, FaCss3Alt, FaDatabase, FaGitAlt, FaGithub, FaServer, FaBrain, FaCloud
} from 'react-icons/fa'
import { SiDjango, SiNumpy, SiPandas, SiRedux, SiTailwindcss } from 'react-icons/si'

const skillsData = [
  {
    title: 'Python',
    description:
      'Expert in Python programming, data manipulation with Pandas & NumPy, and ML model building with frameworks.',
  },
  {
    title: 'Machine Learning',
    description:
      'Hands-on experience with ML algorithms, model evaluation, tuning, and real-world AI applications.',
  },
  {
    title: 'Web Development',
    description:
      'Building responsive front-end and scalable back-end apps using ReactJS, HTML, CSS, JS & Django.',
  },
  {
    title: 'Data Science Projects',
    description:
      'Data visualization, analysis, dashboards, insights extraction using Python libraries.',
  },
]

const skillsDetailedData = [
  {
    title: 'Python',
    description:
      'Strong command of Python programming with hands-on experience in data manipulation and analysis using Pandas and NumPy. Skilled in writing clean, efficient, and scalable code. Experience in building data-driven applications, implementing mathematical models, and developing machine learning solutions using frameworks like Scikit-learn and TensorFlow.',
  },
  {
    title: 'Machine Learning',
    description:
      'Practical experience in implementing supervised and unsupervised machine learning algorithms including regression, classification, clustering, and model optimization. Skilled in data preprocessing, feature engineering, model evaluation, hyperparameter tuning, and performance analysis for real-world AI-based applications.',
  },
  {
    title: 'Web Development',
    description:
      'Experienced in developing responsive and user-friendly web applications using ReactJS, HTML, CSS, and JavaScript for front-end development, along with Django for building secure and scalable back-end systems. Capable of integrating APIs, handling databases, and deploying full-stack applications.',
  },
  {
    title: 'Data Science Projects',
    description:
      'Hands-on experience in end-to-end data science projects including data cleaning, exploratory data analysis (EDA), visualization, dashboard creation, and extracting meaningful insights using Python libraries such as Matplotlib, Seaborn, and Plotly. Able to transform raw data into actionable results.',
  },
]

const tagsData = [
  { icon: <FaPython />, label: 'Python' },
  { icon: <SiPandas />, label: 'Pandas' },
  { icon: <SiNumpy />, label: 'NumPy' },
  { icon: <FaBrain />, label: 'Machine Learning' },
  { icon: <FaBrain />, label: 'Deep Learning' },
  { icon: <FaReact />, label: 'React JS' },
  { icon: <FaJs />, label: 'JavaScript' },
  { icon: <SiDjango />, label: 'Django' },
  { icon: <FaDatabase />, label: 'SQL' },
  { icon: <FaHtml5 />, label: 'HTML' },
  { icon: <FaCss3Alt />, label: 'CSS' },
  { icon: <SiTailwindcss />, label: 'Tailwind' },
  { icon: <FaGitAlt />, label: 'Git' },
  { icon: <FaGithub />, label: 'GitHub' },
  { icon: <FaServer />, label: 'APIs' },
  { icon: <SiRedux />, label: 'Redux' },
  { icon: <FaCloud />, label: 'Deployment' },
]

const categoryMapping = {
  'Python': 0, 'Pandas': 0, 'NumPy': 0,
  'Machine Learning': 1, 'Deep Learning': 1,
  'React JS': 2, 'JavaScript': 2, 'Django': 2, 'SQL': 2, 'HTML': 2, 'CSS': 2, 'Tailwind': 2, 'Redux': 2, 'APIs': 2,
  'Git': 3, 'GitHub': 3, 'Deployment': 3
}

const SkillsSectionSimple = () => {
  const [activeSkill, setActiveSkill] = useState(skillsData[0])
  const [activeSkillDetailed, setActiveSkillDetailed] = useState(skillsDetailedData[0])
  const [selectedSkill, setSelectedSkill] = useState(null)

  const handleTagClick = (tag) => {
    const categoryIdx = categoryMapping[tag.label]
    if (categoryIdx !== undefined) {
      setActiveSkill(skillsData[categoryIdx])
      setActiveSkillDetailed(skillsDetailedData[categoryIdx])
    }
  }

  return (
    <section className="w-full bg-[#0a0f1a] text-white px-3 py-16 sm:px-6 sm:py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 blur-[150px] rounded-full pointer-events-none z-0"></div>
      
      <div className="max-w-6xl mx-auto text-center mb-12 relative z-10">
        <h2 className="text-3xl pointer-events-none xs:text-4xl sm:text-5xl font-extrabold mb-2 text-cyan-400">
          My <span className="text-white">Skills</span>
        </h2>
        <p className="text-cyan-400 text-sm pointer-events-none xs:text-base sm:text-lg tracking-wider">
          — INTERACTIVE 3D TAG CLOUD • CLICK TO EXPLORE —
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative z-10">
        {/* Left Side: 3D Tag Cloud */}
        <div className="w-full flex justify-center">
          <TagCloud3D tags={tagsData} onClickTag={handleTagClick} />
        </div>

        {/* Right Side: Skill selection & details */}
        <div className="flex flex-col gap-6 w-full">
          <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
            {skillsData.map((skill, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setActiveSkill(skill)
                  setActiveSkillDetailed(skillsDetailedData[idx])
                }}
                className={`px-4 py-2.5 rounded-lg font-semibold text-center border text-sm transition-all duration-300 ${
                  activeSkill.title === skill.title
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 border-cyan-400 text-white shadow-[0_0_15px_rgba(34,211,238,0.3)] scale-105'
                    : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {skill.title}
              </button>
            ))}
          </div>

          <Tilt3D>
            <div className="bg-gray-900/80 border border-gray-700/60 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl h-full flex flex-col justify-between">
              <div>
                <span className="text-xs uppercase tracking-widest text-cyan-400 font-bold mb-2 block">Skill Details</span>
                <h3 className="text-2xl pointer-events-none sm:text-3xl font-bold text-white mb-4">
                  {activeSkill.title}
                </h3>
                <p className="text-gray-300 pointer-events-none text-base sm:text-lg leading-relaxed mb-6">
                  {activeSkill.description}
                </p>
              </div>

              <button
                onClick={() => setSelectedSkill(activeSkill)}
                className="self-start inline-flex items-center gap-2 bg-cyan-500 text-white px-5 py-3 rounded-lg font-semibold hover:bg-cyan-400 transition-colors shadow-md text-sm sm:text-base"
              >
                More Details <FiArrowRight />
              </button>
            </div>
          </Tilt3D>
        </div>
      </div>

      {selectedSkill && (
        <SkillModal skill={activeSkillDetailed} onClose={() => setSelectedSkill(null)} />
      )}
    </section>
  )
}

export default SkillsSectionSimple
