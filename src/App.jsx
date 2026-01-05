// import React, { useState, useEffect } from 'react';

// const Portfolio = () => {
//   const [activeSection, setActiveSection] = useState('home');
//   const [visibleSections, setVisibleSections] = useState(new Set());
//   const [typedText, setTypedText] = useState('');
  
//   const roles = ['MERN Stack Developer', 'Backend Specialist', 'Full Stack Engineer', 'API Developer'];
//   const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

//   // Typing animation effect
//   useEffect(() => {
//     const currentRole = roles[currentRoleIndex];
//     let index = 0;
//     const typingInterval = setInterval(() => {
//       if (index <= currentRole.length) {
//         setTypedText(currentRole.slice(0, index));
//         index++;
//       } else {
//         clearInterval(typingInterval);
//         setTimeout(() => {
//           setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
//         }, 2000);
//       }
//     }, 100);

//     return () => clearInterval(typingInterval);
//   }, [currentRoleIndex]);

//   // Handle scroll events
//   useEffect(() => {
//     const handleScroll = () => {
//       const sections = ['home', 'about', 'experience', 'projects', 'skills', 'achievements', 'contact'];
//       const scrollPosition = window.scrollY + 100;

//       sections.forEach(sectionId => {
//         const element = document.getElementById(sectionId);
//         if (element) {
//           const { offsetTop, offsetHeight } = element;
//           if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
//             setActiveSection(sectionId);
//           }

//           const rect = element.getBoundingClientRect();
//           if (rect.top < window.innerHeight && rect.bottom > 0) {
//             setVisibleSections(prev => new Set([...prev, sectionId]));
//           }
//         }
//       });
//     };

//     window.addEventListener('scroll', handleScroll);
//     handleScroll();
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const scrollToSection = (sectionId) => {
//     const element = document.getElementById(sectionId);
//     if (element) {
//       element.scrollIntoView({ behavior: 'smooth' });
//     }
//   };

//   const navItems = [
//     { id: 'home', label: 'Home' },
//     { id: 'about', label: 'About' },
//     { id: 'experience', label: 'Experience' },
//     { id: 'projects', label: 'Projects' },
//     { id: 'skills', label: 'Skills' },
//     { id: 'achievements', label: 'Achievements' },
//     { id: 'contact', label: 'Contact' }
//   ];

//   const projects = [
//     {
//       title: 'E-commerce Platform',
//       description: 'Full-stack e-commerce solution with React frontend, Node.js backend, MongoDB database, and Razorpay payment integration.',
//       technologies: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Razorpay'],
//       features: ['User Authentication', 'Payment Gateway', 'Admin Dashboard', 'Inventory Management']
//     },
//     {
//       title: 'CRM System',
//       description: 'Customer Relationship Management system with role-based access control, real-time notifications, and comprehensive analytics.',
//       technologies: ['React.js', 'Node.js', 'MongoDB', 'JWT', 'Socket.io'],
//       features: ['Role-based Access', 'Real-time Updates', 'Analytics Dashboard', 'Email Integration']
//     },
//     {
//       title: 'Admin Dashboard',
//       description: 'Comprehensive admin panel with data visualization, user management, and system monitoring capabilities.',
//       technologies: ['React.js', 'Express.js', 'MongoDB', 'Chart.js'],
//       features: ['Data Visualization', 'User Management', 'System Monitoring', 'Report Generation']
//     }
//   ];

//   const achievements = [
//     {
//       icon: '🚀',
//       title: 'Performance Optimization',
//       description: 'Reduced database query response time by 40% through schema optimization and indexing strategies.'
//     },
//     {
//       icon: '🔐',
//       title: 'Security Implementation',
//       description: 'Successfully implemented JWT authentication and role-based authorization across multiple applications.'
//     },
//     {
//       icon: '💳',
//       title: 'Payment Integration',
//       description: 'Integrated multiple payment gateways (Razorpay, Stripe) with 99.9% transaction success rate.'
//     },
//     {
//       icon: '📊',
//       title: 'Scalable Architecture',
//       description: 'Designed and developed scalable backend systems handling 10,000+ concurrent users.'
//     }
//   ];

//   const skillCategories = [
//     {
//       title: 'Frontend Development',
//       skills: ['React.js', 'React Native', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Vite.js'],
//       icon: '🎨'
//     },
//     {
//       title: 'Backend Development',
//       skills: ['Node.js', 'Express.js', 'RESTful APIs', 'Middleware', 'API Design'],
//       icon: '⚙️'
//     },
//     {
//       title: 'Database & Storage',
//       skills: ['MongoDB', 'Database Design', 'Query Optimization', 'Schema Design'],
//       icon: '🗄️'
//     },
//     {
//       title: 'Authentication & Security',
//       skills: ['JWT', 'Role-Based Access Control', 'Session Management', 'Security Best Practices'],
//       icon: '🔐'
//     },
//     {
//       title: 'DevOps & Tools',
//       skills: ['Git', 'Visual Studio Code', 'Postman', 'AWS (Basics)', 'Agile Development'],
//       icon: '🛠️'
//     },
//     {
//       title: 'Third-party Integration',
//       skills: ['Razorpay', 'Stripe', 'Nodemailer', 'Textlocal API', 'Email/SMS Services'],
//       icon: '🔗'
//     }
//   ];

//   return (
//     <div className="w-full min-h-screen bg-gradient-to-br from-purple-900 via-violet-800 to-indigo-900 relative overflow-x-hidden">
//       {/* Animated Background Elements */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
//         <div className="absolute top-40 right-10 w-72 h-72 bg-violet-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
//         <div className="absolute bottom-20 left-20 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-2000"></div>
//       </div>

//       {/* Navigation */}
//       <nav className="fixed top-0 w-full z-50 bg-white bg-opacity-10 backdrop-blur-xl border-b border-white border-opacity-20">
//         <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
//           <div className="text-white text-2xl font-bold">
//             Kavana J S
//           </div>
//           <ul className="hidden md:flex space-x-1">
//             {navItems.map(item => (
//               <li key={item.id}>
//                 <button
//                   onClick={() => scrollToSection(item.id)}
//                   className={`text-white px-4 py-2 rounded-full transition-all duration-300 hover:bg-white hover:bg-opacity-20 hover:-translate-y-1 ${
//                     activeSection === item.id ? 'bg-white bg-opacity-30 shadow-lg' : ''
//                   }`}
//                 >
//                   {item.label}
//                 </button>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </nav>

//       {/* Hero Section */}
//       <section id="home" className="min-h-screen flex items-center justify-center px-6 relative">
//         <div className="text-center max-w-5xl mx-auto relative z-10">
//           <div className="mb-8">
//             <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-violet-200 bg-clip-text text-transparent leading-tight">
//               Kavana J S
//             </h1>
//             <div className="text-2xl md:text-3xl text-purple-200 mb-8 h-12 flex items-center justify-center">
//               <span className="border-r-2 border-purple-300 pr-2 animate-pulse">
//                 {typedText}
//               </span>
//             </div>
//           </div>
          
//           <p className="text-xl md:text-2xl text-purple-100 mb-12 leading-relaxed max-w-4xl mx-auto">
//             Crafting scalable web applications and innovative digital solutions with 2+ years of expertise in the MERN stack ecosystem.
//           </p>
          
//           <div className="flex flex-wrap justify-center gap-4 mb-12">
//             <a href="tel:+919148063021" className="group bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-8 py-4 rounded-full backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
//               <span className="text-lg font-semibold">📞 +91-9148063021</span>
//             </a>
//             <a href="mailto:kavanajs0692@gmail.com" className="group bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-8 py-4 rounded-full backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
//               <span className="text-lg font-semibold">✉️ Email Me</span>
//             </a>
//           </div>

//           <div className="flex justify-center gap-6">
//             <a href="https://www.linkedin.com/in/kavana-j-s-180333245/" target="_blank" rel="noopener noreferrer" className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-full hover:-translate-y-2 transition-all duration-300 hover:shadow-xl">
//               💼
//             </a>
//             <a href="https://github.com/KavanaJS12" target="_blank" rel="noopener noreferrer" className="bg-gradient-to-r from-gray-700 to-gray-800 text-white p-4 rounded-full hover:-translate-y-2 transition-all duration-300 hover:shadow-xl">
//               🔗
//             </a>
//           </div>
//         </div>
//       </section>

//       {/* About Section */}
//       <section id="about" className="min-h-screen flex items-center justify-center px-6 py-20">
//         <div className="max-w-6xl w-full">
//           <div className={`bg-white bg-opacity-95 rounded-3xl p-12 shadow-2xl backdrop-blur-md border border-white border-opacity-30 transition-all duration-700 ${
//             visibleSections.has('about') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//           }`}>
//             <div className="text-center mb-12">
//               <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
//                 About Me
//               </h2>
//               <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-violet-500 mx-auto mb-6"></div>
//             </div>
            
//             <div className="grid md:grid-cols-2 gap-12 items-center">
//               <div>
//                 <h3 className="text-2xl font-bold text-purple-700 mb-4">Professional Journey</h3>
//                 <p className="text-lg text-gray-700 leading-relaxed mb-6">
//                   I'm a dedicated MERN Stack Developer based in Bengaluru with a passion for creating innovative web solutions. With 2 years of hands-on experience, I specialize in backend development using Node.js, Express.js, and MongoDB.
//                 </p>
//                 <p className="text-lg text-gray-700 leading-relaxed">
//                   My expertise includes building scalable applications, implementing secure authentication systems, and integrating complex payment gateways. I focus on performance optimization and security best practices in every project.
//                 </p>
//               </div>
              
//               <div className="space-y-6">
//                 <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-6 rounded-2xl">
//                   <h4 className="text-xl font-semibold text-purple-700 mb-3">🎯 Specializations</h4>
//                   <ul className="space-y-2 text-gray-700">
//                     <li>• Backend Architecture & API Development</li>
//                     <li>• Database Design & Optimization</li>
//                     <li>• Payment Gateway Integration</li>
//                     <li>• Authentication & Security Systems</li>
//                   </ul>
//                 </div>
                
//                 <div className="bg-gradient-to-r from-violet-50 to-purple-50 p-6 rounded-2xl">
//                   <h4 className="text-xl font-semibold text-violet-700 mb-3">📍 Location & Availability</h4>
//                   <p className="text-gray-700">Based in Bengaluru, Karnataka, India</p>
//                   <p className="text-green-600 font-semibold">Available for new opportunities</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Experience Section */}
//       <section id="experience" className="min-h-screen flex items-center justify-center px-6 py-20">
//         <div className="max-w-6xl w-full">
//           <div className={`bg-white bg-opacity-95 rounded-3xl p-12 shadow-2xl backdrop-blur-md border border-white border-opacity-30 transition-all duration-700 ${
//             visibleSections.has('experience') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//           }`}>
//             <div className="text-center mb-12">
//               <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
//                 Work Experience
//               </h2>
//               <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-violet-500 mx-auto mb-6"></div>
//             </div>
            
//             <div className="bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50 rounded-3xl p-8 border-l-8 border-purple-500 shadow-lg">
//               <div className="flex flex-col lg:flex-row justify-between items-start mb-6">
//                 <div className="flex-1">
//                   <h3 className="text-2xl font-bold text-purple-700 mb-2">
//                     MERN Stack Developer
//                   </h3>
//                   <p className="text-xl font-semibold text-violet-600 mb-2">
//                     Excerpt Technologies Private Limited
//                   </p>
//                   <p className="text-gray-600 text-lg">Bengaluru, India</p>
//                 </div>
//                 <div className="bg-gradient-to-r from-purple-600 to-violet-600 text-white px-6 py-3 rounded-full font-semibold mt-4 lg:mt-0">
//                   Sep 2023 - Present
//                 </div>
//               </div>
              
//               <div className="grid md:grid-cols-2 gap-8">
//                 <div>
//                   <h4 className="text-lg font-semibold text-purple-700 mb-4">🏗️ Core Responsibilities</h4>
//                   <ul className="space-y-3 text-gray-700">
//                     <li className="flex items-start">
//                       <span className="text-purple-500 mr-3 mt-1 text-lg">•</span>
//                       <span>Building robust backend systems with Node.js and Express.js</span>
//                     </li>
//                     <li className="flex items-start">
//                       <span className="text-purple-500 mr-3 mt-1 text-lg">•</span>
//                       <span>Designing efficient MongoDB schemas and query optimization</span>
//                     </li>
//                     <li className="flex items-start">
//                       <span className="text-purple-500 mr-3 mt-1 text-lg">•</span>
//                       <span>Developing and consuming RESTful APIs</span>
//                     </li>
//                     <li className="flex items-start">
//                       <span className="text-purple-500 mr-3 mt-1 text-lg">•</span>
//                       <span>Implementing authentication and authorization systems</span>
//                     </li>
//                   </ul>
//                 </div>
                
//                 <div>
//                   <h4 className="text-lg font-semibold text-violet-700 mb-4">💼 Project Types</h4>
//                   <ul className="space-y-3 text-gray-700">
//                     <li className="flex items-start">
//                       <span className="text-violet-500 mr-3 mt-1 text-lg">•</span>
//                       <span>E-commerce platforms with payment integration</span>
//                     </li>
//                     <li className="flex items-start">
//                       <span className="text-violet-500 mr-3 mt-1 text-lg">•</span>
//                       <span>CRM systems with advanced features</span>
//                     </li>
//                     <li className="flex items-start">
//                       <span className="text-violet-500 mr-3 mt-1 text-lg">•</span>
//                       <span>Admin dashboards with analytics</span>
//                     </li>
//                     <li className="flex items-start">
//                       <span className="text-violet-500 mr-3 mt-1 text-lg">•</span>
//                       <span>Third-party service integrations</span>
//                     </li>
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Projects Section */}
//       <section id="projects" className="min-h-screen flex items-center justify-center px-6 py-20">
//         <div className="max-w-6xl w-full">
//           <div className={`bg-white bg-opacity-95 rounded-3xl p-12 shadow-2xl backdrop-blur-md border border-white border-opacity-30 transition-all duration-700 ${
//             visibleSections.has('projects') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//           }`}>
//             <div className="text-center mb-12">
//               <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
//                 Featured Projects
//               </h2>
//               <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-violet-500 mx-auto mb-6"></div>
//               <p className="text-xl text-gray-600">Showcase of my development expertise</p>
//             </div>
            
//             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//               {projects.map((project, index) => (
//                 <div key={index} className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-2xl p-6 hover:-translate-y-3 transition-all duration-300 hover:shadow-xl border border-purple-200">
//                   <h3 className="text-xl font-bold text-purple-700 mb-3">{project.title}</h3>
//                   <p className="text-gray-700 mb-4 leading-relaxed">{project.description}</p>
                  
//                   <div className="mb-4">
//                     <h4 className="text-sm font-semibold text-violet-600 mb-2">Technologies:</h4>
//                     <div className="flex flex-wrap gap-2">
//                       {project.technologies.map((tech, techIndex) => (
//                         <span key={techIndex} className="bg-gradient-to-r from-purple-500 to-violet-500 text-white px-3 py-1 rounded-full text-xs font-medium">
//                           {tech}
//                         </span>
//                       ))}
//                     </div>
//                   </div>
                  
//                   <div>
//                     <h4 className="text-sm font-semibold text-purple-600 mb-2">Key Features:</h4>
//                     <ul className="text-sm text-gray-600 space-y-1">
//                       {project.features.map((feature, featureIndex) => (
//                         <li key={featureIndex} className="flex items-center">
//                           <span className="text-purple-500 mr-2">✓</span>
//                           {feature}
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Skills Section */}
//       <section id="skills" className="min-h-screen flex items-center justify-center px-6 py-20">
//         <div className="max-w-6xl w-full">
//           <div className={`bg-white bg-opacity-95 rounded-3xl p-12 shadow-2xl backdrop-blur-md border border-white border-opacity-30 transition-all duration-700 ${
//             visibleSections.has('skills') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//           }`}>
//             <div className="text-center mb-12">
//               <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
//                 Technical Skills
//               </h2>
//               <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-violet-500 mx-auto mb-6"></div>
//               <p className="text-xl text-gray-600">Technologies and tools I master</p>
//             </div>
            
//             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//               {skillCategories.map((category, index) => (
//                 <div
//                   key={index}
//                   className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-3 hover:shadow-xl border border-purple-200"
//                 >
//                   <div className="text-4xl mb-4">{category.icon}</div>
//                   <h3 className="text-xl font-bold text-purple-700 mb-4">
//                     {category.title}
//                   </h3>
//                   <div className="flex flex-wrap gap-2 justify-center">
//                     {category.skills.map((skill, skillIndex) => (
//                       <span
//                         key={skillIndex}
//                         className="bg-gradient-to-r from-purple-500 to-violet-600 text-white px-3 py-2 rounded-full text-sm font-medium hover:scale-105 transition-transform duration-200"
//                       >
//                         {skill}
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Achievements Section */}
//       <section id="achievements" className="min-h-screen flex items-center justify-center px-6 py-20">
//         <div className="max-w-6xl w-full">
//           <div className={`bg-white bg-opacity-95 rounded-3xl p-12 shadow-2xl backdrop-blur-md border border-white border-opacity-30 transition-all duration-700 ${
//             visibleSections.has('achievements') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//           }`}>
//             <div className="text-center mb-12">
//               <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
//                 Key Achievements
//               </h2>
//               <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-violet-500 mx-auto mb-6"></div>
//               <p className="text-xl text-gray-600">Milestones in my development journey</p>
//             </div>
            
//             <div className="grid md:grid-cols-2 gap-8">
//               {achievements.map((achievement, index) => (
//                 <div key={index} className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-2xl p-8 hover:-translate-y-2 transition-all duration-300 hover:shadow-xl border border-purple-200">
//                   <div className="text-5xl mb-4">{achievement.icon}</div>
//                   <h3 className="text-xl font-bold text-purple-700 mb-3">{achievement.title}</h3>
//                   <p className="text-gray-700 leading-relaxed">{achievement.description}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Contact Section */}
//       <section id="contact" className="min-h-screen flex items-center justify-center px-6 py-20">
//         <div className="max-w-6xl w-full">
//           <div className={`bg-white bg-opacity-95 rounded-3xl p-12 shadow-2xl backdrop-blur-md border border-white border-opacity-30 transition-all duration-700 ${
//             visibleSections.has('contact') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//           }`}>
//             <div className="text-center mb-12">
//               <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
//                 Let's Connect
//               </h2>
//               <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-violet-500 mx-auto mb-6"></div>
//               <p className="text-xl text-gray-600">Ready to start your next project?</p>
//             </div>
            
//             <div className="grid md:grid-cols-2 gap-12 items-center">
//               <div>
//                 <h3 className="text-2xl font-bold text-purple-700 mb-6">Get In Touch</h3>
//                 <p className="text-lg text-gray-700 leading-relaxed mb-8">
//                   I'm always interested in new opportunities and challenging projects. Whether you're looking for a skilled MERN stack developer or want to collaborate on innovative web solutions, I'd love to hear from you.
//                 </p>
                
//                 <div className="space-y-4">
//                   <div className="flex items-center space-x-4">
//                     <div className="bg-gradient-to-r from-purple-500 to-violet-500 text-white p-3 rounded-full">📞</div>
//                     <div>
//                       <p className="font-semibold text-gray-800">Phone</p>
//                       <p className="text-gray-600">+91-9148063021</p>
//                     </div>
//                   </div>
                  
//                   <div className="flex items-center space-x-4">
//                     <div className="bg-gradient-to-r from-purple-500 to-violet-500 text-white p-3 rounded-full">✉️</div>
//                     <div>
//                       <p className="font-semibold text-gray-800">Email</p>
//                       <p className="text-gray-600">kavanajs0692@gmail.com</p>
//                     </div>
//                   </div>
                  
//                   <div className="flex items-center space-x-4">
//                     <div className="bg-gradient-to-r from-purple-500 to-violet-500 text-white p-3 rounded-full">📍</div>
//                     <div>
//                       <p className="font-semibold text-gray-800">Location</p>
//                       <p className="text-gray-600">Bengaluru, Karnataka, India</p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
              
//               <div className="space-y-6">
//                 <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-2xl p-8 text-center">
//                   <h4 className="text-xl font-bold text-purple-700 mb-4">Connect with me</h4>
//                   <div className="flex justify-center space-x-6">
//                     <a
//                       href="https://www.linkedin.com/in/kavana-j-s-180333245/"
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-full hover:-translate-y-2 transition-all duration-300 hover:shadow-xl text-2xl"
//                     >
//                       💼
//                     </a>
//                     <a
//                       href="https://github.com/KavanaJS12"
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="bg-gradient-to-r from-gray-700 to-gray-800 text-white p-4 rounded-full hover:-translate-y-2 transition-all duration-300 hover:shadow-xl text-2xl"
//                     >
//                       🔗
//                     </a>
//                   </div>
//                 </div>
//                 </div>
//                 </div>
//                 </div>
//                 </div>
//                 </section>
//               </div>
//   )
// }
// export default Portfolio
            

// import React, { useState, useEffect } from 'react';
// import { Phone, Mail, MapPin, Linkedin, Github, User, Code, Database, Shield, Settings, Link, Menu, X } from 'lucide-react';

// const Portfolio = () => {
//  const [activeSection, setActiveSection] = useState('home');
//   const [visibleSections, setVisibleSections] = useState(new Set());
//   const [typedText, setTypedText] = useState('');
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
//   const roles = ['MERN Stack Developer', 'Backend Specialist', 'Full Stack Engineer', 'API Developer'];
//   const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

//   // Security and Protection Features
//   useEffect(() => {
//     // Disable right-click context menu
//     const handleContextMenu = (e) => {
//       e.preventDefault();
//       return false;
//     };

//     // Disable key combinations for developer tools and screenshots
//     const handleKeyDown = (e) => {
//       // Disable F12 (Developer Tools)
//       if (e.key === 'F12') {
//         e.preventDefault();
//         return false;
//       }
      
//       // Disable Ctrl+Shift+I/J/C (Developer Tools)
//       if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) {
//         e.preventDefault();
//         return false;
//       }
      
//       // Disable Ctrl+U (View Source)
//       if (e.ctrlKey && e.key === 'u') {
//         e.preventDefault();
//         return false;
//       }
      
//       // Disable Ctrl+S (Save Page)
//       if (e.ctrlKey && e.key === 's') {
//         e.preventDefault();
//         return false;
//       }
      
//       // Disable Print Screen
//       if (e.key === 'PrintScreen') {
//         e.preventDefault();
//         return false;
//       }
      
//       // Disable Alt+Tab (prevent easy switching to screenshot tools)
//       if (e.altKey && e.key === 'Tab') {
//         e.preventDefault();
//         return false;
//       }
      
//       // Disable Windows + Shift + S (Windows screenshot tool)
//       if (e.metaKey && e.shiftKey && e.key === 's') {
//         e.preventDefault();
//         return false;
//       }
//     };

//     // Disable text selection
//     const handleSelectStart = (e) => {
//       e.preventDefault();
//       return false;
//     };

//     // Disable drag
//     const handleDragStart = (e) => {
//       e.preventDefault();
//       return false;
//     };

//     // Add event listeners
//     document.addEventListener('contextmenu', handleContextMenu);
//     document.addEventListener('keydown', handleKeyDown);
//     document.addEventListener('selectstart', handleSelectStart);
//     document.addEventListener('dragstart', handleDragStart);

//     // Disable image dragging
//     const images = document.querySelectorAll('img');
//     images.forEach(img => {
//       img.draggable = false;
//       img.addEventListener('dragstart', handleDragStart);
//     });

//     // Console warning message
//     console.clear();
//     console.log('%cSTOP!', 'color: red; font-size: 50px; font-weight: bold;');
//     console.log('%cThis is a browser feature intended for developers. Content is protected by copyright.', 'color: red; font-size: 16px;');

//     // Cleanup function
//     return () => {
//       document.removeEventListener('contextmenu', handleContextMenu);
//       document.removeEventListener('keydown', handleKeyDown);
//       document.removeEventListener('selectstart', handleSelectStart);
//       document.removeEventListener('dragstart', handleDragStart);
//     };
//   }, []);

//   // Additional protection: Clear console periodically
//   useEffect(() => {
//     const clearConsoleInterval = setInterval(() => {
//       console.clear();
//       console.log('%cWebsite content is protected!', 'color: red; font-size: 20px; font-weight: bold;');
//     }, 5000);

//     return () => clearInterval(clearConsoleInterval);
//   }, []);

//   // Typing animation effect
//   useEffect(() => {
//     const currentRole = roles[currentRoleIndex];
//     let index = 0;
//     const typingInterval = setInterval(() => {
//       if (index <= currentRole.length) {
//         setTypedText(currentRole.slice(0, index));
//         index++;
//       } else {
//         clearInterval(typingInterval);
//         setTimeout(() => {
//           setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
//         }, 2000);
//       }
//     }, 100);

//     return () => clearInterval(typingInterval);
//   }, [currentRoleIndex]);

//   // Handle scroll events
//   useEffect(() => {
//     const handleScroll = () => {
//       const sections = ['home', 'about', 'experience', 'projects', 'skills', 'achievements', 'contact'];
//       const scrollPosition = window.scrollY + 100;

//       sections.forEach(sectionId => {
//         const element = document.getElementById(sectionId);
//         if (element) {
//           const { offsetTop, offsetHeight } = element;
//           if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
//             setActiveSection(sectionId);
//           }

//           const rect = element.getBoundingClientRect();
//           if (rect.top < window.innerHeight && rect.bottom > 0) {
//             setVisibleSections(prev => new Set([...prev, sectionId]));
//           }
//         }
//       });
//     };

//     window.addEventListener('scroll', handleScroll);
//     handleScroll();
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const scrollToSection = (sectionId) => {
//     const element = document.getElementById(sectionId);
//     if (element) {
//       element.scrollIntoView({ behavior: 'smooth' });
//       setMobileMenuOpen(false); // Close mobile menu when navigating
//     }
//   };

//   const navItems = [
//     { id: 'home', label: 'Home' },
//     { id: 'about', label: 'About' },
//     { id: 'experience', label: 'Experience' },
//     { id: 'projects', label: 'Projects' },
//     { id: 'skills', label: 'Skills' },
//     { id: 'achievements', label: 'Achievements' },
//     { id: 'contact', label: 'Contact' }
//   ];

//   const projects = [
//     {
//       title: 'E-commerce Platform',
//       description: 'Full-stack e-commerce solution with React frontend, Node.js backend, MongoDB database, and Razorpay payment integration.',
//       technologies: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Razorpay'],
//       features: ['User Authentication', 'Payment Gateway', 'Admin Dashboard', 'Inventory Management']
//     },
//     {
//       title: 'CRM System',
//       description: 'Customer Relationship Management system with role-based access control, real-time notifications, and comprehensive analytics.',
//       technologies: ['React.js', 'Node.js', 'MongoDB', 'JWT', 'Socket.io'],
//       features: ['Role-based Access', 'Real-time Updates', 'Analytics Dashboard', 'Email Integration']
//     },
//     {
//       title: 'Admin Dashboard',
//       description: 'Comprehensive admin panel with data visualization, user management, and system monitoring capabilities.',
//       technologies: ['React.js', 'Express.js', 'MongoDB', 'Chart.js'],
//       features: ['Data Visualization', 'User Management', 'System Monitoring', 'Report Generation']
//     }
//   ];

//   const achievements = [
//     {
//       icon: <Code className="w-6 h-6 md:w-8 md:h-8" />,
//       title: 'Performance Optimization',
//       description: 'Reduced database query response time by 40% through schema optimization and indexing strategies.'
//     },
//     {
//       icon: <Shield className="w-6 h-6 md:w-8 md:h-8" />,
//       title: 'Security Implementation',
//       description: 'Successfully implemented JWT authentication and role-based authorization across multiple applications.'
//     },
//     {
//       icon: <Database className="w-6 h-6 md:w-8 md:h-8" />,
//       title: 'Payment Integration',
//       description: 'Integrated multiple payment gateways (Razorpay, Stripe) with 99.9% transaction success rate.'
//     },
//     {
//       icon: <Settings className="w-6 h-6 md:w-8 md:h-8" />,
//       title: 'Scalable Architecture',
//       description: 'Designed and developed scalable backend systems handling 10,000+ concurrent users.'
//     }
//   ];

//   const skillCategories = [
//     {
//       title: 'Frontend Development',
//       skills: ['React.js', 'React Native', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Vite.js'],
//       icon: <Code className="w-6 h-6 md:w-8 md:h-8" />
//     },
//     {
//       title: 'Backend Development',
//       skills: ['Node.js', 'Express.js', 'RESTful APIs', 'Middleware', 'API Design'],
//       icon: <Settings className="w-6 h-6 md:w-8 md:h-8" />
//     },
//     {
//       title: 'Database & Storage',
//       skills: ['MongoDB', 'Database Design', 'Query Optimization', 'Schema Design'],
//       icon: <Database className="w-6 h-6 md:w-8 md:h-8" />
//     },
//     {
//       title: 'Authentication & Security',
//       skills: ['JWT', 'Role-Based Access Control', 'Session Management', 'Security Best Practices'],
//       icon: <Shield className="w-6 h-6 md:w-8 md:h-8" />
//     },
//     {
//       title: 'DevOps & Tools',
//       skills: ['Git', 'Visual Studio Code', 'Postman', 'AWS (Basics)', 'Agile Development'],
//       icon: <Settings className="w-6 h-6 md:w-8 md:h-8" />
//     },
//     {
//       title: 'Third-party Integration',
//       skills: ['Razorpay', 'Stripe', 'Nodemailer', 'Textlocal API', 'Email/SMS Services'],
//       icon: <Link className="w-6 h-6 md:w-8 md:h-8" />
//     }
//   ];

//   return (
//     <div className="w-full bg-gradient-to-br from-purple-900 via-violet-800 to-indigo-900 relative select-none" 
//          style={{
//            userSelect: 'none',
//            WebkitUserSelect: 'none',
//            MozUserSelect: 'none',
//            msUserSelect: 'none',
//            WebkitTouchCallout: 'none',
//            WebkitUserDrag: 'none',
//            KhtmlUserSelect: 'none'
//          }}
//          onContextMenu={(e) => e.preventDefault()}
//          onSelectStart={(e) => e.preventDefault()}
//          onDragStart={(e) => e.preventDefault()}>
      
//       {/* Fixed Background */}
//       <div className="fixed inset-0 bg-gradient-to-br from-purple-900 via-violet-800 to-indigo-900 -z-10"></div>
      
//       <div className="fixed inset-0 bg-gradient-to-br from-purple-900 via-violet-800 to-indigo-900 -z-10"></div>
      
//       {/* Animated Background Elements */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none -z-5">
//         <div className="absolute top-20 left-10 w-32 h-32 md:w-72 md:h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
//         <div className="absolute top-40 right-10 w-32 h-32 md:w-72 md:h-72 bg-violet-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
//         <div className="absolute bottom-20 left-20 w-32 h-32 md:w-72 md:h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
//       </div>

//       {/* Navigation */}
//       <nav className="fixed top-0 w-full z-50 bg-white bg-opacity-10 backdrop-blur-xl border-b border-white border-opacity-20">
//         <div className="w-full px-4 md:px-6 py-4 flex justify-between items-center">
//           <div className="text-white text-xl md:text-2xl font-bold">
//             Kavana J S
//           </div>
          
//           {/* Desktop Navigation */}
//           <ul className="hidden md:flex space-x-1">
//             {navItems.map(item => (
//               <li key={item.id}>
//                 <button
//                   onClick={() => scrollToSection(item.id)}
//                   className={`text-dark px-3 lg:px-4 py-2 rounded-full transition-all duration-300 hover:bg-white hover:bg-opacity-20 hover:-translate-y-1 text-sm lg:text-base ${
//                     activeSection === item.id ? 'bg-white bg-opacity-30 shadow-lg' : ''
//                   }`}
//                 >
//                   {item.label}
//                 </button>
//               </li>
//             ))}
//           </ul>

//           {/* Mobile Menu Button */}
//           <button
//             onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//             className="md:hidden text-dark p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-all duration-300"
//           >
//             {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//           </button>
//         </div>

//         {/* Mobile Navigation Menu */}
//         {mobileMenuOpen && (
//           <div className="md:hidden bg-white bg-opacity-95 backdrop-blur-xl border-t border-white border-opacity-20">
//             <ul className="py-4">
//               {navItems.map(item => (
//                 <li key={item.id}>
//                   <button
//                     onClick={() => scrollToSection(item.id)}
//                     className={`w-full text-left px-6 py-3 text-purple-700 hover:bg-purple-100 transition-all duration-300 ${
//                       activeSection === item.id ? 'bg-purple-100 border-r-4 border-purple-500' : ''
//                     }`}
//                   >
//                     {item.label}
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}
//       </nav>

//       {/* Hero Section */}
//     {/* Hero Section */}
//      {/* Hero Section */}
//       <section id="home" className="min-h-screen w-full flex items-center justify-center px-4 md:px-6 relative overflow-hidden pt-20 md:pt-0">
//         <div className="w-full max-w-7xl mx-auto relative z-10">
//           <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            
//             {/* Left Column - Profile Image */}
//             <div className="flex justify-center lg:justify-start lg:pl-8 xl:pl-16 order-1 lg:order-1">
//               <div className="relative">
//                 {/* Background decorative elements */}
//                 <div className="absolute -inset-4 bg-gradient-to-r from-purple-400 to-violet-400 rounded-full blur-xl opacity-30 animate-pulse"></div>
//                 <div className="absolute -inset-2 bg-gradient-to-r from-white to-purple-200 rounded-full opacity-20"></div>
                
//                 {/* Profile Image Container */}
//                 <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 md:border-8 border-white shadow-2xl bg-gradient-to-br from-purple-100 to-violet-100">
//                   {/* Placeholder - Replace with your actual image */}
//                   <div className="w-full h-full bg-gradient-to-br from-purple-200 via-violet-200 to-indigo-200 flex items-center justify-center">
//  <img 
//   src="/img/kavana.jpg" 
//   alt="Kavana J S" 
//   className="w-full h-full object-cover"
// />
//                   </div>
               
//                 </div>
//               </div>
//             </div>

//             {/* Right Column - Content */}
//             <div className="space-y-6 md:space-y-8 text-center lg:text-left order-2 lg:order-2">
//               {/* Status Badge */}
//              <div>

//              </div>
              
//               {/* Main Title */}
//               <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold bg-gradient-to-r from-white via-purple-200 to-violet-200 bg-clip-text text-transparent leading-tight">
//                 Kavana J S
//               </h1>
              
//               {/* Animated Role */}
//               <div className="text-xl md:text-2xl lg:text-3xl text-purple-200 h-12 md:h-16 flex items-center justify-center lg:justify-start px-4 lg:px-0">
//                 <span className="border-r-2 md:border-r-4 border-purple-300 pr-2 md:pr-4 animate-pulse">
//                   {typedText}
//                 </span>
//               </div>
              
//               {/* Description */}
//               <p className="text-base md:text-lg lg:text-xl text-purple-100 leading-relaxed max-w-2xl mx-auto lg:mx-0 px-4 lg:px-0">
//                 MCA graduate with 2+ years of professional experience in MERN stack development. I create scalable web applications and robust backend systems that drive business growth.
//               </p>
              
//               {/* Stats */}
//               <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-4 md:gap-6 text-purple-200 py-4 md:py-0">
//                 <div className="flex items-center justify-center lg:justify-start space-x-2 md:space-x-3">
//                   <div className="w-2 h-2 md:w-3 md:h-3 bg-purple-400 rounded-full"></div>
//                   <span className="font-semibold text-sm md:text-base">2+ Years Experience</span>
//                 </div>
//                 <div className="flex items-center justify-center lg:justify-start space-x-2 md:space-x-3">
//                   <div className="w-2 h-2 md:w-3 md:h-3 bg-violet-400 rounded-full"></div>
//                   <span className="font-semibold text-sm md:text-base">MCA Graduate</span>
//                 </div>
//                 <div className="flex items-center justify-center lg:justify-start space-x-2 md:space-x-3">
//                   <div className="w-2 h-2 md:w-3 md:h-3 bg-indigo-400 rounded-full"></div>
//                   <span className="font-semibold text-sm md:text-base">Bengaluru Based</span>
//                 </div>
//               </div>
              
//               {/* Action Buttons */}
//               <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center lg:justify-start pt-0 px-4 lg:px-0">
//                 <a 
//                   href="mailto:kavanajs0692@gmail.com" 
//                   className="group bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white px-6 md:px-8 py-3 md:py-4 rounded-full backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex items-center justify-center space-x-2 md:space-x-3 text-base md:text-lg font-semibold"
//                 >
//                   <Mail className="w-5 h-5 md:w-6 md:h-6" />
//                   <span>Email Me</span>
//                 </a>
//                 <a 
//                   href="tel:+919148063021" 
//                   className="group bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-6 md:px-8 py-3 md:py-4 rounded-full backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex items-center justify-center space-x-2 md:space-x-3 text-base md:text-lg font-semibold border-2 border-white border-opacity-30"
//                 >
//                   <Phone className="w-5 h-5 md:w-6 md:h-6" />
//                   <span className="hidden sm:inline">+91-9148063021</span>
//                   <span className="sm:hidden">Call Me</span>
//                 </a>
//               </div>
              
//               {/* Social Links */}
//               <div className="pt-4">
//                 <p className="text-purple-300 mb-4 text-sm md:text-base">Connect with me</p>
//                 <div className="flex justify-center lg:justify-start space-x-4 md:space-x-6">
//                   <a
//                     href="https://www.linkedin.com/in/kavana-j-s-180333245/"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-3 md:p-4 rounded-full hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:scale-110 group"
//                   >
//                     <Linkedin className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform duration-200" />
//                   </a>
//                   <a
//                     href="https://github.com/KavanaJS12"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="bg-gradient-to-r from-gray-600 to-gray-700 text-white p-3 md:p-4 rounded-full hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:scale-110 group"
//                   >
//                     <Github className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform duration-200" />
//                   </a>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* About Section */}
//       <section id="about" className="min-h-screen w-full px-4 py-10 md:py-0">
//         <div className="w-full h-full flex items-center justify-center">
//           <div className={`bg-white bg-opacity-95 rounded-2xl md:rounded-3xl p-6 md:p-12 shadow-2xl backdrop-blur-md border border-white border-opacity-30 transition-all duration-700 w-full ${
//             visibleSections.has('about') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//           }`}>                    
//             <div className="text-center mb-8 md:mb-12">
//               <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
//                 About Me
//               </h2>
//               <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-purple-500 to-violet-500 mx-auto mb-4 md:mb-6"></div>
//             </div>
            
//             <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
//               <div>
//                 <h3 className="text-xl md:text-2xl font-bold text-purple-700 mb-4 flex items-center">
//                   <User className="w-5 h-5 md:w-6 md:h-6 mr-3" />
//                   Professional Journey
//                 </h3>
//                 <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-4 md:mb-6">
//                   I'm a dedicated MERN Stack Developer based in Bengaluru with a passion for creating innovative web solutions. With 2 years of hands-on experience, I specialize in backend development using Node.js, Express.js, and MongoDB.
//                 </p>
//                 <p className="text-base md:text-lg text-gray-700 leading-relaxed">
//                   My expertise includes building scalable applications, implementing secure authentication systems, and integrating complex payment gateways. I focus on performance optimization and security best practices in every project.
//                 </p>
//               </div>
              
//               <div className="space-y-4 md:space-y-6">
//                 <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-4 md:p-6 rounded-xl md:rounded-2xl">
//                   <h4 className="text-lg md:text-xl font-semibold text-purple-700 mb-3 flex items-center">
//                     <Code className="w-4 h-4 md:w-5 md:h-5 mr-2" />
//                     Specializations
//                   </h4>
//                   <ul className="space-y-2 text-gray-700 text-sm md:text-base">
//                     <li>• Backend Architecture & API Development</li>
//                     <li>• Database Design & Optimization</li>
//                     <li>• Payment Gateway Integration</li>
//                     <li>• Authentication & Security Systems</li>
//                   </ul>
//                 </div>
                
//                 <div className="bg-gradient-to-r from-violet-50 to-purple-50 p-4 md:p-6 rounded-xl md:rounded-2xl">
//                   <h4 className="text-lg md:text-xl font-semibold text-violet-700 mb-3 flex items-center">
//                     <MapPin className="w-4 h-4 md:w-5 md:h-5 mr-2" />
//                     Location & Availability
//                   </h4>
//                   <p className="text-gray-700 text-sm md:text-base">Based in Bengaluru, Karnataka, India</p>
//                   <p className="text-green-600 font-semibold text-sm md:text-base">Available for new opportunities</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Experience Section */}
//       <section id="experience" className="min-h-screen w-full px-4 py-10 md:py-0">
//         <div className="w-full h-full flex items-center justify-center">
//           <div className={`bg-white bg-opacity-95 rounded-2xl md:rounded-3xl p-6 md:p-12 shadow-2xl backdrop-blur-md border border-white border-opacity-30 transition-all duration-700 w-full ${
//             visibleSections.has('experience') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//           }`}>
//             <div className="text-center mb-8 md:mb-12">
//               <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
//                 Work Experience
//               </h2>
//               <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-purple-500 to-violet-500 mx-auto mb-4 md:mb-6"></div>
//             </div>
            
//             <div className="bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50 rounded-2xl md:rounded-3xl p-6 md:p-8 border-l-4 md:border-l-8 border-purple-500 shadow-lg">
//               <div className="flex flex-col lg:flex-row justify-between items-start mb-4 md:mb-6">
//                 <div className="flex-1">
//                   <h3 className="text-xl md:text-2xl font-bold text-purple-700 mb-2">
//                     MERN Stack Developer
//                   </h3>
//                   <p className="text-lg md:text-xl font-semibold text-violet-600 mb-2">
//                     Excerpt Technologies Private Limited
//                   </p>
//                   <p className="text-gray-600 text-base md:text-lg flex items-center">
//                     <MapPin className="w-4 h-4 mr-2" />
//                     Bengaluru, India
//                   </p>
//                 </div>
//                 <div className="bg-gradient-to-r from-purple-600 to-violet-600 text-white px-4 md:px-6 py-2 md:py-3 rounded-full font-semibold mt-4 lg:mt-0 text-sm md:text-base">
//                   Sep 2023 - Present
//                 </div>
//               </div>
              
//               <div className="grid md:grid-cols-2 gap-6 md:gap-8">
//                 <div>
//                   <h4 className="text-base md:text-lg font-semibold text-purple-700 mb-4 flex items-center">
//                     <Settings className="w-4 h-4 md:w-5 md:h-5 mr-2" />
//                     Core Responsibilities
//                   </h4>
//                   <ul className="space-y-2 md:space-y-3 text-gray-700 text-sm md:text-base">
//                     <li className="flex items-start">
//                       <span className="text-purple-500 mr-2 md:mr-3 mt-1 text-base md:text-lg">•</span>
//                       <span>Building robust backend systems with Node.js and Express.js</span>
//                     </li>
//                     <li className="flex items-start">
//                       <span className="text-purple-500 mr-2 md:mr-3 mt-1 text-base md:text-lg">•</span>
//                       <span>Designing efficient MongoDB schemas and query optimization</span>
//                     </li>
//                     <li className="flex items-start">
//                       <span className="text-purple-500 mr-2 md:mr-3 mt-1 text-base md:text-lg">•</span>
//                       <span>Developing and consuming RESTful APIs</span>
//                     </li>
//                     <li className="flex items-start">
//                       <span className="text-purple-500 mr-2 md:mr-3 mt-1 text-base md:text-lg">•</span>
//                       <span>Implementing authentication and authorization systems</span>
//                     </li>
//                   </ul>
//                 </div>
                
//                 <div>
//                   <h4 className="text-base md:text-lg font-semibold text-violet-700 mb-4 flex items-center">
//                     <Code className="w-4 h-4 md:w-5 md:h-5 mr-2" />
//                     Project Types
//                   </h4>
//                   <ul className="space-y-2 md:space-y-3 text-gray-700 text-sm md:text-base">
//                     <li className="flex items-start">
//                       <span className="text-violet-500 mr-2 md:mr-3 mt-1 text-base md:text-lg">•</span>
//                       <span>E-commerce platforms with payment integration</span>
//                     </li>
//                     <li className="flex items-start">
//                       <span className="text-violet-500 mr-2 md:mr-3 mt-1 text-base md:text-lg">•</span>
//                       <span>CRM systems with advanced features</span>
//                     </li>
//                     <li className="flex items-start">
//                       <span className="text-violet-500 mr-2 md:mr-3 mt-1 text-base md:text-lg">•</span>
//                       <span>Admin dashboards with analytics</span>
//                     </li>
//                     <li className="flex items-start">
//                       <span className="text-violet-500 mr-2 md:mr-3 mt-1 text-base md:text-lg">•</span>
//                       <span>Third-party service integrations</span>
//                     </li>
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//   {/* Skills Section */}
//       <section id="skills" className="min-h-screen w-full px-4 py-10 md:py-0">
//         <div className="w-full h-full flex items-center justify-center">
//           <div className={`bg-white bg-opacity-95 rounded-2xl md:rounded-3xl p-6 md:p-12 shadow-2xl backdrop-blur-md border border-white border-opacity-30 transition-all duration-700 w-full ${
//             visibleSections.has('skills') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//           }`}>
//             <div className="text-center mb-8 md:mb-12">
//               <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
//                 Technical Skills
//               </h2>
//               <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-purple-500 to-violet-500 mx-auto mb-4 md:mb-6"></div>
//               <p className="text-lg md:text-xl text-gray-600">Technologies and tools I master</p>
//             </div>
            
//             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
//               {skillCategories.map((category, index) => (
//                 <div
//                   key={index}
//                   className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl md:rounded-2xl p-4 md:p-6 text-center transition-all duration-300 hover:-translate-y-2 md:hover:-translate-y-3 hover:shadow-xl border border-purple-200"
//                 >
//                   <div className="text-purple-600 mb-3 md:mb-4 flex justify-center">{category.icon}</div>
//                   <h3 className="text-lg md:text-xl font-bold text-purple-700 mb-3 md:mb-4">
//                     {category.title}
//                   </h3>
//                   <div className="flex flex-wrap gap-1 md:gap-2 justify-center">
//                     {category.skills.map((skill, skillIndex) => (
//                       <span
//                         key={skillIndex}
//                         className="bg-gradient-to-r from-purple-500 to-violet-600 text-white px-2 md:px-3 py-1 md:py-2 rounded-full text-xs md:text-sm font-medium hover:scale-105 transition-transform duration-200"
//                       >
//                         {skill}
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>
//       {/* Projects Section */}
//       <section id="projects" className="min-h-screen w-full px-4 py-10 md:py-20">
//         <div className="w-full h-full flex items-center justify-center">
//           <div className={`bg-white bg-opacity-95 rounded-2xl md:rounded-3xl p-6 md:p-12 shadow-2xl backdrop-blur-md border border-white border-opacity-30 transition-all duration-700 w-full ${
//             visibleSections.has('projects') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//           }`}>
//             <div className="text-center mb-8 md:mb-12">
//               <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
//                 Featured Projects
//               </h2>
//               <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-purple-500 to-violet-500 mx-auto mb-4 md:mb-6"></div>
//               <p className="text-lg md:text-xl text-gray-600">Showcase of my development expertise</p>
//             </div>
            
//             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
//               {projects.map((project, index) => (
//                 <div key={index} className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl md:rounded-2xl p-4 md:p-6 hover:-translate-y-2 md:hover:-translate-y-3 transition-all duration-300 hover:shadow-xl border border-purple-200">
//                   <h3 className="text-lg md:text-xl font-bold text-purple-700 mb-3">{project.title}</h3>
//                   <p className="text-gray-700 mb-4 leading-relaxed text-sm md:text-base">{project.description}</p>
                  
//                   <div className="mb-4">
//                     <h4 className="text-xs md:text-sm font-semibold text-violet-600 mb-2">Technologies:</h4>
//                     <div className="flex flex-wrap gap-1 md:gap-2">
//                       {project.technologies.map((tech, techIndex) => (
//                         <span key={techIndex} className="bg-gradient-to-r from-purple-500 to-violet-500 text-white px-2 md:px-3 py-1 rounded-full text-xs font-medium">
//                           {tech}
//                         </span>
//                       ))}
//                     </div>
//                   </div>
                  
//                   <div>
//                     <h4 className="text-xs md:text-sm font-semibold text-purple-600 mb-2">Key Features:</h4>
//                     <ul className="text-xs md:text-sm text-gray-600 space-y-1">
//                       {project.features.map((feature, featureIndex) => (
//                         <li key={featureIndex} className="flex items-center">
//                           <span className="text-purple-500 mr-2">✓</span>
//                           {feature}
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

    

//       {/* Achievements Section */}
//       <section id="achievements" className="min-h-screen w-full px-4 py-10 md:py-0">
//         <div className="w-full h-full flex items-center justify-center">
//           <div className={`bg-white bg-opacity-95 rounded-2xl md:rounded-3xl p-6 md:p-12 shadow-2xl backdrop-blur-md border border-white border-opacity-30 transition-all duration-700 w-full ${
//             visibleSections.has('achievements') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//           }`}>
//             <div className="text-center mb-8 md:mb-12">
//               <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
//                 Key Achievements
//               </h2>
//               <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-purple-500 to-violet-500 mx-auto mb-4 md:mb-6"></div>
//               <p className="text-lg md:text-xl text-gray-600">Milestones in my development journey</p>
//             </div>
            
//             <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
//               {achievements.map((achievement, index) => (
//                 <div key={index} className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl md:rounded-2xl p-6 md:p-8 hover:-translate-y-2 transition-all duration-300 hover:shadow-xl border border-purple-200">
//                   <div className="text-purple-600 mb-3 md:mb-4">{achievement.icon}</div>
//                   <h3 className="text-lg md:text-xl font-bold text-purple-700 mb-3">{achievement.title}</h3>
//                   <p className="text-gray-700 leading-relaxed text-sm md:text-base">{achievement.description}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Contact Section */}
//       <section id="contact" className="min-h-screen w-full px-4 py-10 md:py-20">
//         <div className="w-full h-full flex items-center justify-center">
//           <div className={`bg-white bg-opacity-95 rounded-2xl md:rounded-3xl p-6 md:p-12 shadow-2xl backdrop-blur-md border border-white border-opacity-30 transition-all duration-700 w-full ${
//             visibleSections.has('contact') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//           }`}>
//             <div className="text-center mb-8 md:mb-12">
//               <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
//                 Let's Connect
//               </h2>
//               <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-purple-500 to-violet-500 mx-auto mb-4 md:mb-6"></div>
//               <p className="text-lg md:text-xl text-gray-600">Ready to start your next project?</p>
//             </div>
            
//             <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
//               <div>
//                 <h3 className="text-xl md:text-2xl font-bold text-purple-700 mb-4 md:mb-6">Get In Touch</h3>
//                 <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-6 md:mb-8">
//                   I'm always interested in new opportunities and challenging projects. Whether you're looking for a skilled MERN stack developer or want to collaborate on innovative web solutions, I'd love to hear from you.
//                 </p>
                
//                 <div className="space-y-4">
//                   <div className="flex items-center space-x-4">
//                     <div className="bg-gradient-to-r from-purple-500 to-violet-500 text-white p-3 rounded-full">
//                       <Mail className="w-4 h-4 md:w-5 md:h-5" />
//                     </div>
//                     <div>
//                       <p className="font-semibold text-gray-800 text-sm md:text-base">Email</p>
//                       <p className="text-gray-600 text-sm md:text-base">kavanajs0692@gmail.com</p>
//                     </div>
//                   </div>
                  
//                   <div className="flex items-center space-x-4">
//                     <div className="bg-gradient-to-r from-purple-500 to-violet-500 text-white p-3 rounded-full">
//                       <Phone className="w-4 h-4 md:w-5 md:h-5" />
//                     </div>
//                     <div>
//                       <p className="font-semibold text-gray-800 text-sm md:text-base">Phone</p>
//                       <p className="text-gray-600 text-sm md:text-base">+91-9148063021</p>
//                     </div>
//                   </div>
                  
//                   <div className="flex items-center space-x-4">
//                     <div className="bg-gradient-to-r from-purple-500 to-violet-500 text-white p-3 rounded-full">
//                       <MapPin className="w-4 h-4 md:w-5 md:h-5" />
//                     </div>
//                     <div>
//                       <p className="font-semibold text-gray-800 text-sm md:text-base">Location</p>
//                       <p className="text-gray-600 text-sm md:text-base">Bengaluru, Karnataka, India</p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
              
//               <div className="space-y-4 md:space-y-6">
//                 <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl md:rounded-2xl p-6 md:p-8 text-center">
//                   <h4 className="text-lg md:text-xl font-bold text-purple-700 mb-4">Connect with me</h4>
//                   <div className="flex justify-center space-x-4 md:space-x-6">
//                     <a
//                       href="https://www.linkedin.com/in/kavana-j-s-180333245/"
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-3 md:p-4 rounded-full hover:-translate-y-2 transition-all duration-300 hover:shadow-xl group"
//                     >
//                       <Linkedin className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform duration-200" />
//                     </a>
//                     <a
//                       href="https://github.com/KavanaJS12"
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="bg-gradient-to-r from-gray-700 to-gray-800 text-white p-3 md:p-4 rounded-full hover:-translate-y-2 transition-all duration-300 hover:shadow-xl group"
//                     >
//                       <Github className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform duration-200" />
//                     </a>
//                   </div>
//                 </div>

//                 <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl md:rounded-2xl p-6 md:p-8 text-center">
//                   <h4 className="text-lg md:text-xl font-bold text-violet-700 mb-4">Quick Actions</h4>
//                   <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
//                     <a 
//                       href="mailto:kavanajs0692@gmail.com" 
//                       className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white px-4 md:px-6 py-2 md:py-3 rounded-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex items-center justify-center space-x-2 text-sm md:text-base font-semibold"
//                     >
//                       <Mail className="w-4 h-4" />
//                       <span>Send Email</span>
//                     </a>
//                     <a 
//                       href="tel:+919148063021" 
//                       className="bg-white bg-opacity-20 hover:bg-opacity-30 text-purple-700 px-4 md:px-6 py-2 md:py-3 rounded-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex items-center justify-center space-x-2 text-sm md:text-base font-semibold border-2 border-purple-300"
//                     >
//                       <Phone className="w-4 h-4" />
//                       <span className="hidden sm:inline">+91-9148063021</span>
//                       <span className="sm:hidden">Call</span>
//                     </a>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Mobile Menu Overlay */}
//       {mobileMenuOpen && (
//         <div 
//           className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
//           onClick={() => setMobileMenuOpen(false)}
//         ></div>
//       )}
//     </div>
//   );
// };

// export default Portfolio;


// import React, { useState, useEffect } from 'react';
// import { Phone, Mail, MapPin, Linkedin, Github, User, Code, Database, Shield, Settings, Link, Menu, X } from 'lucide-react';

// const Portfolio = () => {
//  const [activeSection, setActiveSection] = useState('home');
//   const [visibleSections, setVisibleSections] = useState(new Set());
//   const [typedText, setTypedText] = useState('');
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
//   const roles = ['MERN Stack Developer', 'Backend Specialist', 'Full Stack Engineer', 'API Developer'];
//   const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

//   // Security and Protection Features
//   useEffect(() => {
//     // Disable right-click context menu
//     const handleContextMenu = (e) => {
//       e.preventDefault();
//       return false;
//     };

//     // Disable key combinations for developer tools and screenshots
//     const handleKeyDown = (e) => {
//       // Disable F12 (Developer Tools)
//       if (e.key === 'F12') {
//         e.preventDefault();
//         return false;
//       }
      
//       // Disable Ctrl+Shift+I/J/C (Developer Tools)
//       if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) {
//         e.preventDefault();
//         return false;
//       }
      
//       // Disable Ctrl+U (View Source)
//       if (e.ctrlKey && e.key === 'u') {
//         e.preventDefault();
//         return false;
//       }
      
//       // Disable Ctrl+S (Save Page)
//       if (e.ctrlKey && e.key === 's') {
//         e.preventDefault();
//         return false;
//       }
      
//       // Disable Print Screen
//       if (e.key === 'PrintScreen') {
//         e.preventDefault();
//         return false;
//       }
      
//       // Disable Alt+Tab (prevent easy switching to screenshot tools)
//       if (e.altKey && e.key === 'Tab') {
//         e.preventDefault();
//         return false;
//       }
      
//       // Disable Windows + Shift + S (Windows screenshot tool)
//       if (e.metaKey && e.shiftKey && e.key === 's') {
//         e.preventDefault();
//         return false;
//       }
//     };

//     // Disable text selection
//     const handleSelectStart = (e) => {
//       e.preventDefault();
//       return false;
//     };

//     // Disable drag
//     const handleDragStart = (e) => {
//       e.preventDefault();
//       return false;
//     };

//     // Add event listeners
//     document.addEventListener('contextmenu', handleContextMenu);
//     document.addEventListener('keydown', handleKeyDown);
//     document.addEventListener('selectstart', handleSelectStart);
//     document.addEventListener('dragstart', handleDragStart);

//     // Disable image dragging
//     const images = document.querySelectorAll('img');
//     images.forEach(img => {
//       img.draggable = false;
//       img.addEventListener('dragstart', handleDragStart);
//     });

//     // Console warning message
//     console.clear();
//     console.log('%cSTOP!', 'color: red; font-size: 50px; font-weight: bold;');
//     console.log('%cThis is a browser feature intended for developers. Content is protected by copyright.', 'color: red; font-size: 16px;');

//     // Cleanup function
//     return () => {
//       document.removeEventListener('contextmenu', handleContextMenu);
//       document.removeEventListener('keydown', handleKeyDown);
//       document.removeEventListener('selectstart', handleSelectStart);
//       document.removeEventListener('dragstart', handleDragStart);
//     };
//   }, []);

//   // Additional protection: Clear console periodically
//   useEffect(() => {
//     const clearConsoleInterval = setInterval(() => {
//       console.clear();
//       console.log('%cWebsite content is protected!', 'color: red; font-size: 20px; font-weight: bold;');
//     }, 5000);

//     return () => clearInterval(clearConsoleInterval);
//   }, []);

//   // Typing animation effect
//   useEffect(() => {
//     const currentRole = roles[currentRoleIndex];
//     let index = 0;
//     const typingInterval = setInterval(() => {
//       if (index <= currentRole.length) {
//         setTypedText(currentRole.slice(0, index));
//         index++;
//       } else {
//         clearInterval(typingInterval);
//         setTimeout(() => {
//           setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
//         }, 2000);
//       }
//     }, 100);

//     return () => clearInterval(typingInterval);
//   }, [currentRoleIndex]);

//   // Handle scroll events
//   useEffect(() => {
//     const handleScroll = () => {
//       const sections = ['home', 'about', 'experience', 'projects', 'skills', 'achievements', 'contact'];
//       const scrollPosition = window.scrollY + 100;

//       sections.forEach(sectionId => {
//         const element = document.getElementById(sectionId);
//         if (element) {
//           const { offsetTop, offsetHeight } = element;
//           if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
//             setActiveSection(sectionId);
//           }

//           const rect = element.getBoundingClientRect();
//           if (rect.top < window.innerHeight && rect.bottom > 0) {
//             setVisibleSections(prev => new Set([...prev, sectionId]));
//           }
//         }
//       });
//     };

//     window.addEventListener('scroll', handleScroll);
//     handleScroll();
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const scrollToSection = (sectionId) => {
//     const element = document.getElementById(sectionId);
//     if (element) {
//       element.scrollIntoView({ behavior: 'smooth' });
//       setMobileMenuOpen(false); // Close mobile menu when navigating
//     }
//   };

//   const navItems = [
//     { id: 'home', label: 'Home' },
//     { id: 'about', label: 'About' },
//     { id: 'experience', label: 'Experience' },
//     { id: 'projects', label: 'Projects' },
//     { id: 'skills', label: 'Skills' },
//     { id: 'achievements', label: 'Achievements' },
//     { id: 'contact', label: 'Contact' }
//   ];

//   const projects = [
//     {
//       title: 'E-commerce Platform',
//       description: 'Full-stack e-commerce solution with React frontend, Node.js backend, MongoDB database, and Razorpay payment integration.',
//       technologies: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Razorpay'],
//       features: ['User Authentication', 'Payment Gateway', 'Admin Dashboard', 'Inventory Management']
//     },
//     {
//       title: 'CRM System',
//       description: 'Customer Relationship Management system with role-based access control, real-time notifications, and comprehensive analytics.',
//       technologies: ['React.js', 'Node.js', 'MongoDB', 'JWT', 'Socket.io'],
//       features: ['Role-based Access', 'Real-time Updates', 'Analytics Dashboard', 'Email Integration']
//     },
//     {
//       title: 'Admin Dashboard',
//       description: 'Comprehensive admin panel with data visualization, user management, and system monitoring capabilities.',
//       technologies: ['React.js', 'Express.js', 'MongoDB', 'Chart.js'],
//       features: ['Data Visualization', 'User Management', 'System Monitoring', 'Report Generation']
//     }
//   ];

//   const achievements = [
//     {
//       icon: <Code className="w-6 h-6 md:w-8 md:h-8" />,
//       title: 'Performance Optimization',
//       description: 'Reduced database query response time by 40% through schema optimization and indexing strategies.'
//     },
//     {
//       icon: <Shield className="w-6 h-6 md:w-8 md:h-8" />,
//       title: 'Security Implementation',
//       description: 'Successfully implemented JWT authentication and role-based authorization across multiple applications.'
//     },
//     {
//       icon: <Database className="w-6 h-6 md:w-8 md:h-8" />,
//       title: 'Payment Integration',
//       description: 'Integrated multiple payment gateways (Razorpay, Stripe) with 99.9% transaction success rate.'
//     },
//     {
//       icon: <Settings className="w-6 h-6 md:w-8 md:h-8" />,
//       title: 'Scalable Architecture',
//       description: 'Designed and developed scalable backend systems handling 10,000+ concurrent users.'
//     }
//   ];

//   const skillCategories = [
//     {
//       title: 'Frontend Development',
//       skills: ['React.js', 'React Native', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Vite.js'],
//       icon: <Code className="w-6 h-6 md:w-8 md:h-8" />
//     },
//     {
//       title: 'Backend Development',
//       skills: ['Node.js', 'Express.js', 'RESTful APIs', 'Middleware', 'API Design'],
//       icon: <Settings className="w-6 h-6 md:w-8 md:h-8" />
//     },
//     {
//       title: 'Database & Storage',
//       skills: ['MongoDB', 'Database Design', 'Query Optimization', 'Schema Design'],
//       icon: <Database className="w-6 h-6 md:w-8 md:h-8" />
//     },
//     {
//       title: 'Authentication & Security',
//       skills: ['JWT', 'Role-Based Access Control', 'Session Management', 'Security Best Practices'],
//       icon: <Shield className="w-6 h-6 md:w-8 md:h-8" />
//     },
//     {
//       title: 'DevOps & Tools',
//       skills: ['Git', 'Visual Studio Code', 'Postman', 'AWS (Basics)', 'Agile Development'],
//       icon: <Settings className="w-6 h-6 md:w-8 md:h-8" />
//     },
//     {
//       title: 'Third-party Integration',
//       skills: ['Razorpay', 'Stripe', 'Nodemailer', 'Textlocal API', 'Email/SMS Services'],
//       icon: <Link className="w-6 h-6 md:w-8 md:h-8" />
//     }
//   ];

//   return (
//     <div className="w-full bg-gradient-to-br from-purple-900 via-violet-800 to-indigo-900 relative select-none" 
//          style={{
//            userSelect: 'none',
//            WebkitUserSelect: 'none',
//            MozUserSelect: 'none',
//            msUserSelect: 'none',
//            WebkitTouchCallout: 'none',
//            WebkitUserDrag: 'none',
//            KhtmlUserSelect: 'none'
//          }}
//          onContextMenu={(e) => e.preventDefault()}
//          onSelectStart={(e) => e.preventDefault()}
//          onDragStart={(e) => e.preventDefault()}>
      
//       {/* Fixed Background */}
//       <div className="fixed inset-0 bg-gradient-to-br from-purple-900 via-violet-800 to-indigo-900 -z-10"></div>
      
//       <div className="fixed inset-0 bg-gradient-to-br from-purple-900 via-violet-800 to-indigo-900 -z-10"></div>
      
//       {/* Animated Background Elements */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none -z-5">
//         <div className="absolute top-20 left-10 w-32 h-32 md:w-72 md:h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
//         <div className="absolute top-40 right-10 w-32 h-32 md:w-72 md:h-72 bg-violet-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
//         <div className="absolute bottom-20 left-20 w-32 h-32 md:w-72 md:h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
//       </div>

//       {/* Navigation */}
//       <nav className="fixed top-0 w-full z-50 bg-white bg-opacity-10 backdrop-blur-xl border-b border-white border-opacity-20">
//         <div className="w-full px-4 md:px-6 py-4 flex justify-between items-center">
//           <div className="text-white text-xl md:text-2xl font-bold">
//             Kavana J S
//           </div>
          
//           {/* Desktop Navigation */}
//           <ul className="hidden md:flex space-x-1">
//             {navItems.map(item => (
//               <li key={item.id}>
//                 <button
//                   onClick={() => scrollToSection(item.id)}
//                   className={`text-dark px-3 lg:px-4 py-2 rounded-full transition-all duration-300 hover:bg-white hover:bg-opacity-20 hover:-translate-y-1 text-sm lg:text-base ${
//                     activeSection === item.id ? 'bg-white bg-opacity-30 shadow-lg' : ''
//                   }`}
//                 >
//                   {item.label}
//                 </button>
//               </li>
//             ))}
//           </ul>

//           {/* Mobile Menu Button */}
//           <button
//             onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//             className="md:hidden text-dark p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-all duration-300"
//           >
//             {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//           </button>
//         </div>

//         {/* Mobile Navigation Menu */}
//         {mobileMenuOpen && (
//           <div className="md:hidden bg-white bg-opacity-95 backdrop-blur-xl border-t border-white border-opacity-20">
//             <ul className="py-4">
//               {navItems.map(item => (
//                 <li key={item.id}>
//                   <button
//                     onClick={() => scrollToSection(item.id)}
//                     className={`w-full text-left px-6 py-3 text-purple-700 hover:bg-purple-100 transition-all duration-300 ${
//                       activeSection === item.id ? 'bg-purple-100 border-r-4 border-purple-500' : ''
//                     }`}
//                   >
//                     {item.label}
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}
//       </nav>

//       {/* Hero Section */}
//       <section id="home" className="min-h-screen w-full flex items-center justify-center px-4 md:px-6 py-12 md:py-16">
//         <div className="w-full max-w-7xl mx-auto relative z-10">
//           <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            
//             {/* Left Column - Profile Image */}
//             <div className="flex justify-center lg:justify-start lg:pl-8 xl:pl-16 order-1 lg:order-1">
//               <div className="relative">
//                 {/* Background decorative elements */}
//                 <div className="absolute -inset-4 bg-gradient-to-r from-purple-400 to-violet-400 rounded-full blur-xl opacity-30 animate-pulse"></div>
//                 <div className="absolute -inset-2 bg-gradient-to-r from-white to-purple-200 rounded-full opacity-20"></div>
                
//                 {/* Profile Image Container */}
//                 <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 md:border-8 border-white shadow-2xl bg-gradient-to-br from-purple-100 to-violet-100">
//                   {/* Placeholder - Replace with your actual image */}
//                   <div className="w-full h-full bg-gradient-to-br from-purple-200 via-violet-200 to-indigo-200 flex items-center justify-center">
//                     <img 
//                       src="/img/kavana.jpg" 
//                       alt="Kavana J S" 
//                       className="w-full h-full object-cover"
//                     />
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Right Column - Content */}
//             <div className="space-y-6 md:space-y-8 text-center lg:text-left order-2 lg:order-2">
//               {/* Main Title */}
//               <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold bg-gradient-to-r from-white via-purple-200 to-violet-200 bg-clip-text text-transparent leading-tight">
//                 Kavana J S
//               </h1>
              
//               {/* Animated Role */}
//               <div className="text-xl md:text-2xl lg:text-3xl text-purple-200 h-12 md:h-16 flex items-center justify-center lg:justify-start px-4 lg:px-0">
//                 <span className="border-r-2 md:border-r-4 border-purple-300 pr-2 md:pr-4 animate-pulse">
//                   {typedText}
//                 </span>
//               </div>
              
//               {/* Description */}
//               <p className="text-base md:text-lg lg:text-xl text-purple-100 leading-relaxed max-w-2xl mx-auto lg:mx-0 px-4 lg:px-0">
//                 MCA graduate with 2+ years of professional experience in MERN stack development. I create scalable web applications and robust backend systems that drive business growth.
//               </p>
              
//               {/* Stats */}
//               <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-4 md:gap-6 text-purple-200 py-4 md:py-0">
//                 <div className="flex items-center justify-center lg:justify-start space-x-2 md:space-x-3">
//                   <div className="w-2 h-2 md:w-3 md:h-3 bg-purple-400 rounded-full"></div>
//                   <span className="font-semibold text-sm md:text-base">2+ Years Experience</span>
//                 </div>
//                 <div className="flex items-center justify-center lg:justify-start space-x-2 md:space-x-3">
//                   <div className="w-2 h-2 md:w-3 md:h-3 bg-violet-400 rounded-full"></div>
//                   <span className="font-semibold text-sm md:text-base">MCA Graduate</span>
//                 </div>
//                 <div className="flex items-center justify-center lg:justify-start space-x-2 md:space-x-3">
//                   <div className="w-2 h-2 md:w-3 md:h-3 bg-indigo-400 rounded-full"></div>
//                   <span className="font-semibold text-sm md:text-base">Bengaluru Based</span>
//                 </div>
//               </div>
              
//               {/* Action Buttons */}
//               <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center lg:justify-start pt-0 px-4 lg:px-0">
//                 <a 
//                   href="mailto:kavanajs0692@gmail.com" 
//                   className="group bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white px-6 md:px-8 py-3 md:py-4 rounded-full backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex items-center justify-center space-x-2 md:space-x-3 text-base md:text-lg font-semibold"
//                 >
//                   <Mail className="w-5 h-5 md:w-6 md:h-6" />
//                   <span>Email Me</span>
//                 </a>
//                 <a 
//                   href="tel:+919148063021" 
//                   className="group bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-6 md:px-8 py-3 md:py-4 rounded-full backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex items-center justify-center space-x-2 md:space-x-3 text-base md:text-lg font-semibold border-2 border-white border-opacity-30"
//                 >
//                   <Phone className="w-5 h-5 md:w-6 md:h-6" />
//                   <span className="hidden sm:inline">+91-9148063021</span>
//                   <span className="sm:hidden">Call Me</span>
//                 </a>
//               </div>
              
//               {/* Social Links */}
//               <div className="pt-4">
//                 <p className="text-purple-300 mb-4 text-sm md:text-base">Connect with me</p>
//                 <div className="flex justify-center lg:justify-start space-x-4 md:space-x-6">
//                   <a
//                     href="https://www.linkedin.com/in/kavana-j-s-180333245/"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-3 md:p-4 rounded-full hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:scale-110 group"
//                   >
//                     <Linkedin className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform duration-200" />
//                   </a>
//                   <a
//                     href="https://github.com/KavanaJS12"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="bg-gradient-to-r from-gray-600 to-gray-700 text-white p-3 md:p-4 rounded-full hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:scale-110 group"
//                   >
//                     <Github className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform duration-200" />
//                   </a>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* About Section */}
//       <section id="about" className="min-h-screen w-full flex items-center justify-center px-4 py-12 md:py-16">
//         <div className={`bg-white bg-opacity-95 rounded-2xl md:rounded-3xl p-6 md:p-12 shadow-2xl backdrop-blur-md border border-white border-opacity-30 transition-all duration-700 w-full ${
//           visibleSections.has('about') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//         }`}>                    
//           <div className="text-center mb-8 md:mb-12">
//             <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
//               About Me
//             </h2>
//             <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-purple-500 to-violet-500 mx-auto mb-4 md:mb-6"></div>
//           </div>
          
//           <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
//             <div>
//               <h3 className="text-xl md:text-2xl font-bold text-purple-700 mb-4 flex items-center">
//                 <User className="w-5 h-5 md:w-6 md:h-6 mr-3" />
//                 Professional Journey
//               </h3>
//               <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-4 md:mb-6">
//                 I'm a dedicated MERN Stack Developer based in Bengaluru with a passion for creating innovative web solutions. With 2 years of hands-on experience, I specialize in backend development using Node.js, Express.js, and MongoDB.
//               </p>
//               <p className="text-base md:text-lg text-gray-700 leading-relaxed">
//                 My expertise includes building scalable applications, implementing secure authentication systems, and integrating complex payment gateways. I focus on performance optimization and security best practices in every project.
//               </p>
//             </div>
            
//             <div className="space-y-4 md:space-y-6">
//               <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-4 md:p-6 rounded-xl md:rounded-2xl">
//                 <h4 className="text-lg md:text-xl font-semibold text-purple-700 mb-3 flex items-center">
//                   <Code className="w-4 h-4 md:w-5 md:h-5 mr-2" />
//                   Specializations
//                 </h4>
//                 <ul className="space-y-2 text-gray-700 text-sm md:text-base">
//                   <li>• Backend Architecture & API Development</li>
//                   <li>• Database Design & Optimization</li>
//                   <li>• Payment Gateway Integration</li>
//                   <li>• Authentication & Security Systems</li>
//                 </ul>
//               </div>
              
//               <div className="bg-gradient-to-r from-violet-50 to-purple-50 p-4 md:p-6 rounded-xl md:rounded-2xl">
//                 <h4 className="text-lg md:text-xl font-semibold text-violet-700 mb-3 flex items-center">
//                   <MapPin className="w-4 h-4 md:w-5 md:h-5 mr-2" />
//                   Location & Availability
//                 </h4>
//                 <p className="text-gray-700 text-sm md:text-base">Based in Bengaluru, Karnataka, India</p>
//                 <p className="text-green-600 font-semibold text-sm md:text-base">Available for new opportunities</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Experience Section */}
//       <section id="experience" className="min-h-screen w-full flex items-center justify-center px-4 py-12 md:py-16">
//         <div className={`bg-white bg-opacity-95 rounded-2xl md:rounded-3xl p-6 md:p-12 shadow-2xl backdrop-blur-md border border-white border-opacity-30 transition-all duration-700 w-full ${
//           visibleSections.has('experience') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//         }`}>
//           <div className="text-center mb-8 md:mb-12">
//             <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
//               Work Experience
//             </h2>
//             <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-purple-500 to-violet-500 mx-auto mb-4 md:mb-6"></div>
//           </div>
          
//           <div className="bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50 rounded-2xl md:rounded-3xl p-6 md:p-8 border-l-4 md:border-l-8 border-purple-500 shadow-lg">
//             <div className="flex flex-col lg:flex-row justify-between items-start mb-4 md:mb-6">
//               <div className="flex-1">
//                 <h3 className="text-xl md:text-2xl font-bold text-purple-700 mb-2">
//                   MERN Stack Developer
//                 </h3>
//                 <p className="text-lg md:text-xl font-semibold text-violet-600 mb-2">
//                   Excerpt Technologies Private Limited
//                 </p>
//                 <p className="text-gray-600 text-base md:text-lg flex items-center">
//                   <MapPin className="w-4 h-4 mr-2" />
//                   Bengaluru, India
//                 </p>
//               </div>
//               <div className="bg-gradient-to-r from-purple-600 to-violet-600 text-white px-4 md:px-6 py-2 md:py-3 rounded-full font-semibold mt-4 lg:mt-0 text-sm md:text-base">
//                 Sep 2023 - Present
//               </div>
//             </div>
            
//             <div className="grid md:grid-cols-2 gap-6 md:gap-8">
//               <div>
//                 <h4 className="text-base md:text-lg font-semibold text-purple-700 mb-4 flex items-center">
//                   <Settings className="w-4 h-4 md:w-5 md:h-5 mr-2" />
//                   Core Responsibilities
//                 </h4>
//                 <ul className="space-y-2 md:space-y-3 text-gray-700 text-sm md:text-base">
//                   <li className="flex items-start">
//                     <span className="text-purple-500 mr-2 md:mr-3 mt-1 text-base md:text-lg">•</span>
//                     <span>Building robust backend systems with Node.js and Express.js</span>
//                   </li>
//                   <li className="flex items-start">
//                     <span className="text-purple-500 mr-2 md:mr-3 mt-1 text-base md:text-lg">•</span>
//                     <span>Designing efficient MongoDB schemas and query optimization</span>
//                   </li>
//                   <li className="flex items-start">
//                     <span className="text-purple-500 mr-2 md:mr-3 mt-1 text-base md:text-lg">•</span>
//                     <span>Developing and consuming RESTful APIs</span>
//                   </li>
//                   <li className="flex items-start">
//                     <span className="text-purple-500 mr-2 md:mr-3 mt-1 text-base md:text-lg">•</span>
//                     <span>Implementing authentication and authorization systems</span>
//                   </li>
//                 </ul>
//               </div>
              
//               <div>
//                 <h4 className="text-base md:text-lg font-semibold text-violet-700 mb-4 flex items-center">
//                   <Code className="w-4 h-4 md:w-5 md:h-5 mr-2" />
//                   Project Types
//                 </h4>
//                 <ul className="space-y-2 md:space-y-3 text-gray-700 text-sm md:text-base">
//                   <li className="flex items-start">
//                     <span className="text-violet-500 mr-2 md:mr-3 mt-1 text-base md:text-lg">•</span>
//                     <span>E-commerce platforms with payment integration</span>
//                   </li>
//                   <li className="flex items-start">
//                     <span className="text-violet-500 mr-2 md:mr-3 mt-1 text-base md:text-lg">•</span>
//                     <span>CRM systems with advanced features</span>
//                   </li>
//                   <li className="flex items-start">
//                     <span className="text-violet-500 mr-2 md:mr-3 mt-1 text-base md:text-lg">•</span>
//                     <span>Admin dashboards with analytics</span>
//                   </li>
//                   <li className="flex items-start">
//                     <span className="text-violet-500 mr-2 md:mr-3 mt-1 text-base md:text-lg">•</span>
//                     <span>Third-party service integrations</span>
//                   </li>
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Projects Section */}
//       <section id="projects" className="min-h-screen w-full flex items-center justify-center px-4 py-20 md:py-24">
//         <div className={`bg-white bg-opacity-95 rounded-2xl md:rounded-3xl p-6 md:p-12 shadow-2xl backdrop-blur-md border border-white border-opacity-30 transition-all duration-700 w-full ${
//           visibleSections.has('projects') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//         }`}>
//           <div className="text-center mb-8 md:mb-12">
//             <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
//               Featured Projects
//             </h2>
//             <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-purple-500 to-violet-500 mx-auto mb-4 md:mb-6"></div>
//             <p className="text-lg md:text-xl text-gray-600">Showcase of my development expertise</p>
//           </div>
          
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
//             {projects.map((project, index) => (
//               <div key={index} className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl md:rounded-2xl p-4 md:p-6 hover:-translate-y-2 md:hover:-translate-y-3 transition-all duration-300 hover:shadow-xl border border-purple-200">
//                 <h3 className="text-lg md:text-xl font-bold text-purple-700 mb-3">{project.title}</h3>
//                 <p className="text-gray-700 mb-4 leading-relaxed text-sm md:text-base">{project.description}</p>
                
//                 <div className="mb-4">
//                   <h4 className="text-xs md:text-sm font-semibold text-violet-600 mb-2">Technologies:</h4>
//                   <div className="flex flex-wrap gap-1 md:gap-2">
//                     {project.technologies.map((tech, techIndex) => (
//                       <span key={techIndex} className="bg-gradient-to-r from-purple-500 to-violet-500 text-white px-2 md:px-3 py-1 rounded-full text-xs font-medium">
//                         {tech}
//                       </span>
//                     ))}
//                   </div>
//                 </div>
                
//                 <div>
//                   <h4 className="text-xs md:text-sm font-semibold text-purple-600 mb-2">Key Features:</h4>
//                   <ul className="text-xs md:text-sm text-gray-600 space-y-1">
//                     {project.features.map((feature, featureIndex) => (
//                       <li key={featureIndex} className="flex items-center">
//                         <span className="text-purple-500 mr-2">✓</span>
//                         {feature}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Skills Section */}
//       <section id="skills" className="min-h-screen w-full flex items-center justify-center px-4 py-20 md:py-24">
//         <div className={`bg-white bg-opacity-95 rounded-2xl md:rounded-3xl p-6 md:p-12 shadow-2xl backdrop-blur-md border border-white border-opacity-30 transition-all duration-700 w-full ${
//           visibleSections.has('skills') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//         }`}>
//           <div className="text-center mb-8 md:mb-12">
//             <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
//               Technical Skills
//             </h2>
//             <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-purple-500 to-violet-500 mx-auto mb-4 md:mb-6"></div>
//             <p className="text-lg md:text-xl text-gray-600">Technologies and tools I master</p>
//           </div>
          
//           <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
//             {skillCategories.map((category, index) => (
//               <div
//                 key={index}
//                 className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl md:rounded-2xl p-4 md:p-6 text-center transition-all duration-300 hover:-translate-y-2 md:hover:-translate-y-3 hover:shadow-xl border border-purple-200"
//               >
//                 <div className="text-purple-600 mb-3 md:mb-4 flex justify-center">{category.icon}</div>
//                 <h3 className="text-lg md:text-xl font-bold text-purple-700 mb-3 md:mb-4">
//                   {category.title}
//                 </h3>
//                 <div className="flex flex-wrap gap-1 md:gap-2 justify-center">
//                   {category.skills.map((skill, skillIndex) => (
//                     <span
//                       key={skillIndex}
//                       className="bg-gradient-to-r from-purple-500 to-violet-600 text-white px-2 md:px-3 py-1 md:py-2 rounded-full text-xs md:text-sm font-medium hover:scale-105 transition-transform duration-200"
//                     >
//                       {skill}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Achievements Section */}
//       <section id="achievements" className="min-h-screen w-full flex items-center justify-center px-4 py-20 md:py-24">
//         <div className={`bg-white bg-opacity-95 rounded-2xl md:rounded-3xl p-6 md:p-12 shadow-2xl backdrop-blur-md border border-white border-opacity-30 transition-all duration-700 w-full ${
//           visibleSections.has('achievements') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//         }`}>
//           <div className="text-center mb-8 md:mb-12">
//             <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
//               Key Achievements
//             </h2>
//             <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-purple-500 to-violet-500 mx-auto mb-4 md:mb-6"></div>
//             <p className="text-lg md:text-xl text-gray-600">Milestones in my development journey</p>
//           </div>
          
//           <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
//             {achievements.map((achievement, index) => (
//               <div key={index} className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl md:rounded-2xl p-6 md:p-8 hover:-translate-y-2 transition-all duration-300 hover:shadow-xl border border-purple-200">
//                 <div className="text-purple-600 mb-3 md:mb-4">{achievement.icon}</div>
//                 <h3 className="text-lg md:text-xl font-bold text-purple-700 mb-3">{achievement.title}</h3>
//                 <p className="text-gray-700 leading-relaxed text-sm md:text-base">{achievement.description}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Contact Section */}
//       <section id="contact" className="min-h-screen w-full flex items-center justify-center px-4 py-20 md:py-24">
//         <div className={`bg-white bg-opacity-95 rounded-2xl md:rounded-3xl p-6 md:p-12 shadow-2xl backdrop-blur-md border border-white border-opacity-30 transition-all duration-700 w-full ${
//           visibleSections.has('contact') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//         }`}>
//           <div className="text-center mb-8 md:mb-12">
//             <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
//               Let's Connect
//             </h2>
//             <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-purple-500 to-violet-500 mx-auto mb-4 md:mb-6"></div>
//             <p className="text-lg md:text-xl text-gray-600">Ready to start your next project?</p>
//           </div>
          
//           <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
//             <div>
//               <h3 className="text-xl md:text-2xl font-bold text-purple-700 mb-4 md:mb-6">Get In Touch</h3>
//               <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-6 md:mb-8">
//                 I'm always interested in new opportunities and challenging projects. Whether you're looking for a skilled MERN stack developer or want to collaborate on innovative web solutions, I'd love to hear from you.
//               </p>
              
//               <div className="space-y-4">
//                 <div className="flex items-center space-x-4">
//                   <div className="bg-gradient-to-r from-purple-500 to-violet-500 text-white p-3 rounded-full">
//                     <Mail className="w-4 h-4 md:w-5 md:h-5" />
//                   </div>
//                   <div>
//                     <p className="font-semibold text-gray-800 text-sm md:text-base">Email</p>
//                     <p className="text-gray-600 text-sm md:text-base">kavanajs0692@gmail.com</p>
//                   </div>
//                 </div>
                
//                 <div className="flex items-center space-x-4">
//                   <div className="bg-gradient-to-r from-purple-500 to-violet-500 text-white p-3 rounded-full">
//                     <Phone className="w-4 h-4 md:w-5 md:h-5" />
//                   </div>
//                   <div>
//                     <p className="font-semibold text-gray-800 text-sm md:text-base">Phone</p>
//                     <p className="text-gray-600 text-sm md:text-base">+91-9148063021</p>
//                   </div>
//                 </div>
                
//                 <div className="flex items-center space-x-4">
//                   <div className="bg-gradient-to-r from-purple-500 to-violet-500 text-white p-3 rounded-full">
//                     <MapPin className="w-4 h-4 md:w-5 md:h-5" />
//                   </div>
//                   <div>
//                     <p className="font-semibold text-gray-800 text-sm md:text-base">Location</p>
//                     <p className="text-gray-600 text-sm md:text-base">Bengaluru, Karnataka, India</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
            
//             <div className="space-y-4 md:space-y-6">
//               <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl md:rounded-2xl p-6 md:p-8 text-center">
//                 <h4 className="text-lg md:text-xl font-bold text-purple-700 mb-4">Connect with me</h4>
//                 <div className="flex justify-center space-x-4 md:space-x-6">
//                   <a
//                     href="https://www.linkedin.com/in/kavana-j-s-180333245/"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-3 md:p-4 rounded-full hover:-translate-y-2 transition-all duration-300 hover:shadow-xl group"
//                   >
//                     <Linkedin className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform duration-200" />
//                   </a>
//                   <a
//                     href="https://github.com/KavanaJS12"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="bg-gradient-to-r from-gray-700 to-gray-800 text-white p-3 md:p-4 rounded-full hover:-translate-y-2 transition-all duration-300 hover:shadow-xl group"
//                   >
//                     <Github className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform duration-200" />
//                   </a>
//                 </div>
//               </div>

//               <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl md:rounded-2xl p-6 md:p-8 text-center">
//                 <h4 className="text-lg md:text-xl font-bold text-violet-700 mb-4">Quick Actions</h4>
//                 <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
//                   <a 
//                     href="mailto:kavanajs0692@gmail.com" 
//                     className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white px-4 md:px-6 py-2 md:py-3 rounded-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex items-center justify-center space-x-2 text-sm md:text-base font-semibold"
//                   >
//                     <Mail className="w-4 h-4" />
//                     <span>Send Email</span>
//                   </a>
//                   <a 
//                     href="tel:+919148063021" 
//                     className="bg-white bg-opacity-20 hover:bg-opacity-30 text-purple-700 px-4 md:px-6 py-2 md:py-3 rounded-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex items-center justify-center space-x-2 text-sm md:text-base font-semibold border-2 border-purple-300"
//                   >
//                     <Phone className="w-4 h-4" />
//                     <span className="hidden sm:inline">+91-9148063021</span>
//                     <span className="sm:hidden">Call</span>
//                   </a>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Mobile Menu Overlay */}
//       {mobileMenuOpen && (
//         <div 
//           className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
//           onClick={() => setMobileMenuOpen(false)}
//         ></div>
//       )}
//     </div>
//   );
// };

// export default Portfolio;

// import React, { useState, useEffect } from 'react';
// import { Phone, Mail, MapPin, Linkedin, Github, User, Code, Database, Shield, Settings, Link, Menu, X } from 'lucide-react';

// const Portfolio = () => {
//  const [activeSection, setActiveSection] = useState('home');
//   const [visibleSections, setVisibleSections] = useState(new Set());
//   const [typedText, setTypedText] = useState('');
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
//   const roles = ['MERN Stack Developer'];
//   const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

//   // Security and Protection Features
//   useEffect(() => {
//     // Disable right-click context menu
//     const handleContextMenu = (e) => {
//       e.preventDefault();
//       return false;
//     };

//     // Disable key combinations for developer tools and screenshots
//     const handleKeyDown = (e) => {
//       // Disable F12 (Developer Tools)
//       if (e.key === 'F12') {
//         e.preventDefault();
//         return false;
//       }
      
//       // Disable Ctrl+Shift+I/J/C (Developer Tools)
//       if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) {
//         e.preventDefault();
//         return false;
//       }
      
//       // Disable Ctrl+U (View Source)
//       if (e.ctrlKey && e.key === 'u') {
//         e.preventDefault();
//         return false;
//       }
      
//       // Disable Ctrl+S (Save Page)
//       if (e.ctrlKey && e.key === 's') {
//         e.preventDefault();
//         return false;
//       }
      
//       // Disable Print Screen
//       if (e.key === 'PrintScreen') {
//         e.preventDefault();
//         return false;
//       }
      
//       // Disable Alt+Tab (prevent easy switching to screenshot tools)
//       if (e.altKey && e.key === 'Tab') {
//         e.preventDefault();
//         return false;
//       }
      
//       // Disable Windows + Shift + S (Windows screenshot tool)
//       if (e.metaKey && e.shiftKey && e.key === 's') {
//         e.preventDefault();
//         return false;
//       }
//     };

//     // Disable text selection
//     const handleSelectStart = (e) => {
//       e.preventDefault();
//       return false;
//     };

//     // Disable drag
//     const handleDragStart = (e) => {
//       e.preventDefault();
//       return false;
//     };

//     // Add event listeners
//     document.addEventListener('contextmenu', handleContextMenu);
//     document.addEventListener('keydown', handleKeyDown);
//     document.addEventListener('selectstart', handleSelectStart);
//     document.addEventListener('dragstart', handleDragStart);

//     // Disable image dragging
//     const images = document.querySelectorAll('img');
//     images.forEach(img => {
//       img.draggable = false;
//       img.addEventListener('dragstart', handleDragStart);
//     });

//     // Console warning message
//     console.clear();
//     console.log('%cSTOP!', 'color: red; font-size: 50px; font-weight: bold;');
//     console.log('%cThis is a browser feature intended for developers. Content is protected by copyright.', 'color: red; font-size: 16px;');

//     // Cleanup function
//     return () => {
//       document.removeEventListener('contextmenu', handleContextMenu);
//       document.removeEventListener('keydown', handleKeyDown);
//       document.removeEventListener('selectstart', handleSelectStart);
//       document.removeEventListener('dragstart', handleDragStart);
//     };
//   }, []);

//   // Additional protection: Clear console periodically
//   useEffect(() => {
//     const clearConsoleInterval = setInterval(() => {
//       console.clear();
//       console.log('%cWebsite content is protected!', 'color: red; font-size: 20px; font-weight: bold;');
//     }, 5000);

//     return () => clearInterval(clearConsoleInterval);
//   }, []);

//   // Typing animation effect
//   useEffect(() => {
//     const currentRole = roles[currentRoleIndex];
//     let index = 0;
//     const typingInterval = setInterval(() => {
//       if (index <= currentRole.length) {
//         setTypedText(currentRole.slice(0, index));
//         index++;
//       } else {
//         clearInterval(typingInterval);
//         setTimeout(() => {
//           setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
//         }, 2000);
//       }
//     }, 100);

//     return () => clearInterval(typingInterval);
//   }, [currentRoleIndex]);

//   // Handle scroll events
//   useEffect(() => {
//     const handleScroll = () => {
//       const sections = ['home', 'about', 'experience', 'projects', 'skills', 'achievements', 'contact'];
//       const scrollPosition = window.scrollY + 100;

//       sections.forEach(sectionId => {
//         const element = document.getElementById(sectionId);
//         if (element) {
//           const { offsetTop, offsetHeight } = element;
//           if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
//             setActiveSection(sectionId);
//           }

//           const rect = element.getBoundingClientRect();
//           if (rect.top < window.innerHeight && rect.bottom > 0) {
//             setVisibleSections(prev => new Set([...prev, sectionId]));
//           }
//         }
//       });
//     };

//     window.addEventListener('scroll', handleScroll);
//     handleScroll();
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const scrollToSection = (sectionId) => {
//     const element = document.getElementById(sectionId);
//     if (element) {
//       element.scrollIntoView({ behavior: 'smooth' });
//       setMobileMenuOpen(false); // Close mobile menu when navigating
//     }
//   };

//   const navItems = [
//     { id: 'home', label: 'Home' },
//     { id: 'about', label: 'About' },
//     { id: 'experience', label: 'Experience' },
//     { id: 'projects', label: 'Projects' },
//     { id: 'skills', label: 'Skills' },
//     { id: 'achievements', label: 'Achievements' },
//     { id: 'contact', label: 'Contact' }
//   ];

//   const projects = [
//     {
//       title: 'E-commerce Platform',
//       description: 'Full-stack e-commerce solution with React frontend, Node.js backend, MongoDB database, and Razorpay payment integration.',
//       technologies: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Razorpay'],
//       features: ['User Authentication', 'Payment Gateway', 'Admin Dashboard', 'Inventory Management']
//     },
//     {
//       title: 'CRM System',
//       description: 'Customer Relationship Management system with role-based access control, real-time notifications, and comprehensive analytics.',
//       technologies: ['React.js', 'Node.js', 'MongoDB', 'JWT', 'Socket.io'],
//       features: ['Role-based Access', 'Real-time Updates', 'Analytics Dashboard', 'Email Integration']
//     },
//     {
//       title: 'Admin Dashboard',
//       description: 'Comprehensive admin panel with data visualization, user management, and system monitoring capabilities.',
//       technologies: ['React.js', 'Express.js', 'MongoDB', 'Chart.js'],
//       features: ['Data Visualization', 'User Management', 'System Monitoring', 'Report Generation']
//     }
//   ];

//   const achievements = [
//     {
//       icon: <Code className="w-6 h-6 md:w-8 md:h-8" />,
//       title: 'Performance Optimization',
//       description: 'Reduced database query response time by 40% through schema optimization and indexing strategies.'
//     },
//     {
//       icon: <Shield className="w-6 h-6 md:w-8 md:h-8" />,
//       title: 'Security Implementation',
//       description: 'Successfully implemented JWT authentication and role-based authorization across multiple applications.'
//     },
//     {
//       icon: <Database className="w-6 h-6 md:w-8 md:h-8" />,
//       title: 'Payment Integration',
//       description: 'Integrated multiple payment gateways (Razorpay, Stripe) with 99.9% transaction success rate.'
//     },
//     {
//       icon: <Settings className="w-6 h-6 md:w-8 md:h-8" />,
//       title: 'Scalable Architecture',
//       description: 'Designed and developed scalable backend systems handling 10,000+ concurrent users.'
//     }
//   ];

//   const skillCategories = [
//     {
//       title: 'Frontend Development',
//       skills: ['React.js', 'React Native', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Vite.js'],
//       icon: <Code className="w-6 h-6 md:w-8 md:h-8" />
//     },
//     {
//       title: 'Backend Development',
//       skills: ['Node.js', 'Express.js', 'RESTful APIs', 'Middleware', 'API Design'],
//       icon: <Settings className="w-6 h-6 md:w-8 md:h-8" />
//     },
//     {
//       title: 'Database & Storage',
//       skills: ['MongoDB', 'Database Design', 'Query Optimization', 'Schema Design'],
//       icon: <Database className="w-6 h-6 md:w-8 md:h-8" />
//     },
//     {
//       title: 'Authentication & Security',
//       skills: ['JWT', 'Role-Based Access Control', 'Session Management', 'Security Best Practices'],
//       icon: <Shield className="w-6 h-6 md:w-8 md:h-8" />
//     },
//     {
//       title: 'DevOps & Tools',
//       skills: ['Git', 'Visual Studio Code', 'Postman', 'AWS (Basics)', 'Agile Development'],
//       icon: <Settings className="w-6 h-6 md:w-8 md:h-8" />
//     },
//     {
//       title: 'Third-party Integration',
//       skills: ['Razorpay', 'Stripe', 'Nodemailer', 'Textlocal API', 'Email/SMS Services'],
//       icon: <Link className="w-6 h-6 md:w-8 md:h-8" />
//     }
//   ];

//   return (
//     <div className="w-full bg-white relative select-none" 
//          style={{
//            userSelect: 'none',
//            WebkitUserSelect: 'none',
//            MozUserSelect: 'none',
//            msUserSelect: 'none',
//            WebkitTouchCallout: 'none',
//            WebkitUserDrag: 'none',
//            KhtmlUserSelect: 'none'
//          }}
//          onContextMenu={(e) => e.preventDefault()}
//          onSelectStart={(e) => e.preventDefault()}
//          onDragStart={(e) => e.preventDefault()}>
      
//       {/* Navigation */}
//       <nav className="fixed top-0 w-full z-50 bg-white bg-opacity-95 backdrop-blur-xl border-b border-gray-200">
//         <div className="w-full px-4 md:px-6 py-4 flex justify-between items-center">
//           <div className="text-dark-300 text-xl md:text-2xl font-bold">
//             Kavana J S
//           </div>
          
//           {/* Desktop Navigation */}
//           <ul className="hidden md:flex space-x-1">
//             {navItems.map(item => (
//               <li key={item.id}>
//                 <button
//                   onClick={() => scrollToSection(item.id)}
//                   className={`text-dark px-3 lg:px-4 py-2 rounded-full transition-all duration-300 hover:bg-purple-50 hover:-translate-y-1 text-sm lg:text-base ${
//                     activeSection === item.id ? 'bg-purple-50 shadow-lg text-purple-400' : ''
//                   }`}
//                 >
//                   {item.label}
//                 </button>
//               </li>
//             ))}
//           </ul>

//           {/* Mobile Menu Button */}
//           <button
//             onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//             className="md:hidden text-dark p-2 hover:bg-purple-50 rounded-lg transition-all duration-300"
//           >
//             {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//           </button>
//         </div>

//         {/* Mobile Navigation Menu */}
//         {mobileMenuOpen && (
//           <div className="md:hidden bg-white bg-opacity-95 backdrop-blur-xl border-t border-gray-200">
//             <ul className="py-4">
//               {navItems.map(item => (
//                 <li key={item.id}>
//                   <button
//                     onClick={() => scrollToSection(item.id)}
//                     className={`w-full text-left px-6 py-3 text-dark hover:bg-purple-50 transition-all duration-300 ${
//                       activeSection === item.id ? 'bg-purple-50 border-r-4 border-purple-300' : ''
//                     }`}
//                   >
//                     {item.label}
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}
//       </nav>

//       {/* Hero Section */}
//       <section id="home" className="min-h-screen w-full flex items-center justify-center px-4 md:px-6 py-12 md:py-16">
//         <div className="w-full max-w-7xl mx-auto relative z-10">
//           <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            
//             {/* Left Column - Profile Image */}
//             <div className="flex justify-center lg:justify-start lg:pl-8 xl:pl-16 order-1 lg:order-1">
//               <div className="relative">
//                 {/* Profile Image Container */}
//                 <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 md:border-8 border-gray-200 shadow-xl bg-gray-100">
//                   {/* Placeholder - Replace with your actual image */}
//                   <div className="w-full h-full bg-gray-100 flex items-center justify-center">
//                     <img 
//                       src="/img/kavana.jpg" 
//                       alt="Kavana J S" 
//                       className="w-full h-full object-cover"
//                     />
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Right Column - Content */}
//             <div className="space-y-6 md:space-y-8 text-center lg:text-left order-2 lg:order-2">
//               {/* Main Title */}
//               <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold bg-gradient-to-r from-purple-800 via-purple-600 to-purple-700 bg-clip-text text-transparent leading-tight">
//                 Kavana J S
//               </h1>
              
//               {/* Animated Role */}
//               <div className="text-xl md:text-2xl lg:text-3xl text-purple-700 h-12 md:h-16 flex items-center justify-center lg:justify-start px-4 lg:px-0">
//                 <span className="  pr-2 md:pr-4 animate-pulse">
//                   {typedText}
//                 </span>
//               </div>
              
//               {/* Description */}
//               <p className="text-base md:text-lg lg:text-xl text-purple-600 leading-relaxed max-w-2xl mx-auto lg:mx-0 px-4 lg:px-0">
//                 MCA graduate with 2+ years of professional experience in MERN stack development. I create scalable web applications and robust backend systems that drive business growth.
//               </p>
              
//               {/* Stats */}
//               <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-4 md:gap-6 text-purple-600 py-4 md:py-0">
//                 <div className="flex items-center justify-center lg:justify-start space-x-2 md:space-x-3">
//                   <div className="w-2 h-2 md:w-3 md:h-3 bg-purple-400 rounded-full"></div>
//                   <span className="font-semibold text-sm md:text-base">2+ Years Experience</span>
//                 </div>
//                 <div className="flex items-center justify-center lg:justify-start space-x-2 md:space-x-3">
//                   <div className="w-2 h-2 md:w-3 md:h-3 bg-purple-500 rounded-full"></div>
//                   <span className="font-semibold text-sm md:text-base">MCA Graduate</span>
//                 </div>
//                 <div className="flex items-center justify-center lg:justify-start space-x-2 md:space-x-3">
//                   <div className="w-2 h-2 md:w-3 md:h-3 bg-purple-400 rounded-full"></div>
//                   <span className="font-semibold text-sm md:text-base">Bengaluru Based</span>
//                 </div>
//               </div>
              
//               {/* Action Buttons */}
//               <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center lg:justify-start pt-0 px-4 lg:px-0">
//                 <a 
//                   href="mailto:kavanajs0692@gmail.com" 
//                   className="group bg-gradient-to-r from-purple-400 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white px-6 md:px-8 py-3 md:py-4 rounded-full transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex items-center justify-center space-x-2 md:space-x-3 text-base md:text-lg font-semibold"
//                 >
//                   <Mail className="w-5 h-5 md:w-6 md:h-6" />
//                   <span>Email Me</span>
//                 </a>
//                 <a 
//                   href="tel:+919148063021" 
//                   className="group bg-gray-100 hover:bg-gray-200 text-purple-700 px-6 md:px-8 py-3 md:py-4 rounded-full transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex items-center justify-center space-x-2 md:space-x-3 text-base md:text-lg font-semibold border-2 border-purple-300"
//                 >
//                   <Phone className="w-5 h-5 md:w-6 md:h-6" />
//                   <span className="hidden sm:inline">+91-9148063021</span>
//                   <span className="sm:hidden">Call Me</span>
//                 </a>
//               </div>
              
//               {/* Social Links */}
//               <div className="pt-4">
//                 <p className="text-purple-500 mb-4 text-sm md:text-base">Connect with me</p>
//                 <div className="flex justify-center lg:justify-start space-x-4 md:space-x-6">
//                   <a
//                     href="https://www.linkedin.com/in/kavana-j-s-180333245/"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-3 md:p-4 rounded-full hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:scale-110 group"
//                   >
//                     <Linkedin className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform duration-200" />
//                   </a>
//                   <a
//                     href="https://github.com/KavanaJS12"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="bg-gradient-to-r from-gray-600 to-gray-700 text-white p-3 md:p-4 rounded-full hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:scale-110 group"
//                   >
//                     <Github className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform duration-200" />
//                   </a>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* About Section */}
//       <section id="about" className="min-h-screen w-full flex items-center justify-center px-4 py-12 md:py-16">
//         <div className={`bg-gray-50 rounded-2xl md:rounded-3xl p-6 md:p-12 shadow-xl border border-gray-200 transition-all duration-700 w-full ${
//           visibleSections.has('about') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//         }`}>                    
//           <div className="text-center mb-8 md:mb-12">
//             <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
//               About Me
//             </h2>
//             <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-purple-400 to-purple-500 mx-auto mb-4 md:mb-6"></div>
//           </div>
          
//           <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
//             <div>
//               <h3 className="text-xl md:text-2xl font-bold text-purple-700 mb-4 flex items-center">
//                 <User className="w-5 h-5 md:w-6 md:h-6 mr-3" />
//                 Professional Journey
//               </h3>
//               <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-4 md:mb-6">
//                 I'm a dedicated MERN Stack Developer based in Bengaluru with a passion for creating innovative web solutions. With 2 years of hands-on experience, I specialize in backend development using Node.js, Express.js, and MongoDB.
//               </p>
//               <p className="text-base md:text-lg text-gray-700 leading-relaxed">
//                 My expertise includes building scalable applications, implementing secure authentication systems, and integrating complex payment gateways. I focus on performance optimization and security best practices in every project.
//               </p>
//             </div>
            
//             <div className="space-y-4 md:space-y-6">
//               <div className="bg-white p-4 md:p-6 rounded-xl md:rounded-2xl border border-gray-200 shadow-md">
//                 <h4 className="text-lg md:text-xl font-semibold text-purple-700 mb-3 flex items-center">
//                   <Code className="w-4 h-4 md:w-5 md:h-5 mr-2" />
//                   Specializations
//                 </h4>
//                 <ul className="space-y-2 text-gray-700 text-sm md:text-base">
//                   <li>• Backend Architecture & API Development</li>
//                   <li>• Database Design & Optimization</li>
//                   <li>• Payment Gateway Integration</li>
//                   <li>• Authentication & Security Systems</li>
//                 </ul>
//               </div>
              
//               <div className="bg-white p-4 md:p-6 rounded-xl md:rounded-2xl border border-gray-200 shadow-md">
//                 <h4 className="text-lg md:text-xl font-semibold text-purple-700 mb-3 flex items-center">
//                   <MapPin className="w-4 h-4 md:w-5 md:h-5 mr-2" />
//                   Location & Availability
//                 </h4>
//                 <p className="text-gray-700 text-sm md:text-base">Based in Bengaluru, Karnataka, India</p>
//                 <p className="text-green-600 font-semibold text-sm md:text-base">Available for new opportunities</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Experience Section */}
//       <section id="experience" className="min-h-screen w-full flex items-center justify-center px-4 py-12 md:py-16">
//         <div className={`bg-gray-50 rounded-2xl md:rounded-3xl p-6 md:p-12 shadow-xl border border-gray-200 transition-all duration-700 w-full ${
//           visibleSections.has('experience') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//         }`}>
//           <div className="text-center mb-8 md:mb-12">
//             <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
//               Work Experience
//             </h2>
//             <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-purple-400 to-purple-500 mx-auto mb-4 md:mb-6"></div>
//           </div>
          
//           <div className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 border-l-4 md:border-l-8 border-purple-500 shadow-lg">
//             <div className="flex flex-col lg:flex-row justify-between items-start mb-4 md:mb-6">
//               <div className="flex-1">
//                 <h3 className="text-xl md:text-2xl font-bold text-purple-700 mb-2">
//                   MERN Stack Developer
//                 </h3>
//                 <p className="text-lg md:text-xl font-semibold text-purple-600 mb-2">
//                   Excerpt Technologies Private Limited
//                 </p>
//                 <p className="text-gray-600 text-base md:text-lg flex items-center">
//                   <MapPin className="w-4 h-4 mr-2" />
//                   Bengaluru, India
//                 </p>
//               </div>
//               <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-4 md:px-6 py-2 md:py-3 rounded-full font-semibold mt-4 lg:mt-0 text-sm md:text-base">
//                 Sep 2023 - Present
//               </div>
//             </div>
            
//             <div className="grid md:grid-cols-2 gap-6 md:gap-8">
//               <div>
//                 <h4 className="text-base md:text-lg font-semibold text-purple-700 mb-4 flex items-center">
//                   <Settings className="w-4 h-4 md:w-5 md:h-5 mr-2" />
//                   Core Responsibilities
//                 </h4>
//                 <ul className="space-y-2 md:space-y-3 text-gray-700 text-sm md:text-base">
//                   <li className="flex items-start">
//                     <span className="text-purple-500 mr-2 md:mr-3 mt-1 text-base md:text-lg">•</span>
//                     <span>Designing efficient MongoDB schemas and query optimization</span>
//                   </li>
//                   <li className="flex items-start">
//                     <span className="text-purple-500 mr-2 md:mr-3 mt-1 text-base md:text-lg">•</span>
//                     <span>Developing and consuming RESTful APIs</span>
//                   </li>
//                   <li className="flex items-start">
//                     <span className="text-purple-500 mr-2 md:mr-3 mt-1 text-base md:text-lg">•</span>
//                     <span>Implementing authentication and authorization systems</span>
//                   </li>
//                 </ul>
//               </div>
              
//               <div>
//                 <h4 className="text-base md:text-lg font-semibold text-purple-700 mb-4 flex items-center">
//                   <Code className="w-4 h-4 md:w-5 md:h-5 mr-2" />
//                   Project Types
//                 </h4>
//                 <ul className="space-y-2 md:space-y-3 text-gray-700 text-sm md:text-base">
//                   <li className="flex items-start">
//                     <span className="text-purple-500 mr-2 md:mr-3 mt-1 text-base md:text-lg">•</span>
//                     <span>E-commerce platforms with payment integration</span>
//                   </li>
//                   <li className="flex items-start">
//                     <span className="text-purple-500 mr-2 md:mr-3 mt-1 text-base md:text-lg">•</span>
//                     <span>CRM systems with advanced features</span>
//                   </li>
//                   <li className="flex items-start">
//                     <span className="text-purple-500 mr-2 md:mr-3 mt-1 text-base md:text-lg">•</span>
//                     <span>Admin dashboards with analytics</span>
//                   </li>
//                   <li className="flex items-start">
//                     <span className="text-purple-500 mr-2 md:mr-3 mt-1 text-base md:text-lg">•</span>
//                     <span>Third-party service integrations</span>
//                   </li>
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Projects Section */}
//       <section id="projects" className="min-h-screen w-full flex items-center justify-center px-4 py-20 md:py-24">
//         <div className={`bg-gray-50 rounded-2xl md:rounded-3xl p-6 md:p-12 shadow-xl border border-gray-200 transition-all duration-700 w-full ${
//           visibleSections.has('projects') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//         }`}>
//           <div className="text-center mb-8 md:mb-12">
//             <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
//               Featured Projects
//             </h2>
//             <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-purple-400 to-purple-500 mx-auto mb-4 md:mb-6"></div>
//             <p className="text-lg md:text-xl text-gray-600">Showcase of my development expertise</p>
//           </div>
          
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
//             {projects.map((project, index) => (
//               <div key={index} className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 hover:-translate-y-2 md:hover:-translate-y-3 transition-all duration-300 hover:shadow-xl border border-gray-200">
//                 <h3 className="text-lg md:text-xl font-bold text-purple-700 mb-3">{project.title}</h3>
//                 <p className="text-gray-700 mb-4 leading-relaxed text-sm md:text-base">{project.description}</p>
                
//                 <div className="mb-4">
//                   <h4 className="text-xs md:text-sm font-semibold text-purple-600 mb-2">Technologies:</h4>
//                   <div className="flex flex-wrap gap-1 md:gap-2">
//                     {project.technologies.map((tech, techIndex) => (
//                       <span key={techIndex} className="bg-gradient-to-r from-purple-400 to-purple-500 text-white px-2 md:px-3 py-1 rounded-full text-xs font-medium">
//                         {tech}
//                       </span>
//                     ))}
//                   </div>
//                 </div>
                
//                 <div>
//                   <h4 className="text-xs md:text-sm font-semibold text-purple-600 mb-2">Key Features:</h4>
//                   <ul className="text-xs md:text-sm text-gray-600 space-y-1">
//                     {project.features.map((feature, featureIndex) => (
//                       <li key={featureIndex} className="flex items-center">
//                         <span className="text-purple-500 mr-2">✓</span>
//                         {feature}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Skills Section */}
//       <section id="skills" className="min-h-screen w-full flex items-center justify-center px-4 py-20 md:py-24">
//         <div className={`bg-gray-50 rounded-2xl md:rounded-3xl p-6 md:p-12 shadow-xl border border-gray-200 transition-all duration-700 w-full ${
//           visibleSections.has('skills') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//         }`}>
//           <div className="text-center mb-8 md:mb-12">
//             <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
//               Technical Skills
//             </h2>
//             <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-purple-400 to-purple-500 mx-auto mb-4 md:mb-6"></div>
//             <p className="text-lg md:text-xl text-gray-600">Technologies and tools I master</p>
//           </div>
          
//           <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
//             {skillCategories.map((category, index) => (
//               <div
//                 key={index}
//                 className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 text-center transition-all duration-300 hover:-translate-y-2 md:hover:-translate-y-3 hover:shadow-xl border border-gray-200"
//               >
//                 <div className="text-purple-600 mb-3 md:mb-4 flex justify-center">{category.icon}</div>
//                 <h3 className="text-lg md:text-xl font-bold text-purple-700 mb-3 md:mb-4">
//                   {category.title}
//                 </h3>
//                 <div className="flex flex-wrap gap-1 md:gap-2 justify-center">
//                   {category.skills.map((skill, skillIndex) => (
//                     <span
//                       key={skillIndex}
//                       className="bg-gradient-to-r from-purple-400 to-purple-600 text-white px-2 md:px-3 py-1 md:py-2 rounded-full text-xs md:text-sm font-medium hover:scale-105 transition-transform duration-200"
//                     >
//                       {skill}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Achievements Section */}
//       <section id="achievements" className="min-h-screen w-full flex items-center justify-center px-4 py-20 md:py-24">
//         <div className={`bg-gray-50 rounded-2xl md:rounded-3xl p-6 md:p-12 shadow-xl border border-gray-200 transition-all duration-700 w-full ${
//           visibleSections.has('achievements') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//         }`}>
//           <div className="text-center mb-8 md:mb-12">
//             <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
//               Key Achievements
//             </h2>
//             <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-purple-400 to-purple-500 mx-auto mb-4 md:mb-6"></div>
//             <p className="text-lg md:text-xl text-gray-600">Milestones in my development journey</p>
//           </div>
          
//           <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
//             {achievements.map((achievement, index) => (
//               <div key={index} className="bg-white rounded-xl md:rounded-2xl p-6 md:p-8 hover:-translate-y-2 transition-all duration-300 hover:shadow-xl border border-gray-200">
//                 <div className="text-purple-600 mb-3 md:mb-4">{achievement.icon}</div>
//                 <h3 className="text-lg md:text-xl font-bold text-purple-700 mb-3">{achievement.title}</h3>
//                 <p className="text-gray-700 leading-relaxed text-sm md:text-base">{achievement.description}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Contact Section */}
//       <section id="contact" className="min-h-screen w-full flex items-center justify-center px-4 py-20 md:py-24">
//         <div className={`bg-gray-50 rounded-2xl md:rounded-3xl p-6 md:p-12 shadow-xl border border-gray-200 transition-all duration-700 w-full ${
//           visibleSections.has('contact') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//         }`}>
//           <div className="text-center mb-8 md:mb-12">
//             <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
//               Let's Connect
//             </h2>
//             <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-purple-400 to-purple-500 mx-auto mb-4 md:mb-6"></div>
//             <p className="text-lg md:text-xl text-gray-600">Ready to start your next project?</p>
//           </div>
          
//           <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
//             <div>
//               <h3 className="text-xl md:text-2xl font-bold text-purple-700 mb-4 md:mb-6">Get In Touch</h3>
//               <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-6 md:mb-8">
//                 I'm always interested in new opportunities and challenging projects. Whether you're looking for a skilled MERN stack developer or want to collaborate on innovative web solutions, I'd love to hear from you.
//               </p>
              
//               <div className="space-y-4">
//                 <div className="flex items-center space-x-4">
//                   <div className="bg-gradient-to-r from-purple-400 to-purple-500 text-white p-3 rounded-full">
//                     <Mail className="w-4 h-4 md:w-5 md:h-5" />
//                   </div>
//                   <div>
//                     <p className="font-semibold text-gray-800 text-sm md:text-base">Email</p>
//                     <p className="text-gray-600 text-sm md:text-base">kavanajs0692@gmail.com</p>
//                   </div>
//                 </div>
                
//                 <div className="flex items-center space-x-4">
//                   <div className="bg-gradient-to-r from-purple-400 to-purple-500 text-white p-3 rounded-full">
//                     <Phone className="w-4 h-4 md:w-5 md:h-5" />
//                   </div>
//                   <div>
//                     <p className="font-semibold text-gray-800 text-sm md:text-base">Phone</p>
//                     <p className="text-gray-600 text-sm md:text-base">+91-9148063021</p>
//                   </div>
//                 </div>
                
//                 <div className="flex items-center space-x-4">
//                   <div className="bg-gradient-to-r from-purple-400 to-purple-500 text-white p-3 rounded-full">
//                     <MapPin className="w-4 h-4 md:w-5 md:h-5" />
//                   </div>
//                   <div>
//                     <p className="font-semibold text-gray-800 text-sm md:text-base">Location</p>
//                     <p className="text-gray-600 text-sm md:text-base">Bengaluru, Karnataka, India</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
            
//             <div className="space-y-4 md:space-y-6">
//               <div className="bg-white rounded-xl md:rounded-2xl p-6 md:p-8 text-center border border-gray-200 shadow-md">
//                 <h4 className="text-lg md:text-xl font-bold text-purple-700 mb-4">Connect with me</h4>
//                 <div className="flex justify-center space-x-4 md:space-x-6">
//                   <a
//                     href="https://www.linkedin.com/in/kavana-j-s-180333245/"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-3 md:p-4 rounded-full hover:-translate-y-2 transition-all duration-300 hover:shadow-xl group"
//                   >
//                     <Linkedin className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform duration-200" />
//                   </a>
//                   <a
//                     href="https://github.com/KavanaJS12"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="bg-gradient-to-r from-gray-700 to-gray-800 text-white p-3 md:p-4 rounded-full hover:-translate-y-2 transition-all duration-300 hover:shadow-xl group"
//                   >
//                     <Github className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform duration-200" />
//                   </a>
//                 </div>
//               </div>

//               <div className="bg-white rounded-xl md:rounded-2xl p-6 md:p-8 text-center border border-gray-200 shadow-md">
//                 <h4 className="text-lg md:text-xl font-bold text-purple-700 mb-4">Quick Actions</h4>
//                 <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
//                   <a 
//                     href="mailto:kavanajs0692@gmail.com" 
//                     className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white px-4 md:px-6 py-2 md:py-3 rounded-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex items-center justify-center space-x-2 text-sm md:text-base font-semibold"
//                   >
//                     <Mail className="w-4 h-4" />
//                     <span>Send Email</span>
//                   </a>
//                   <a 
//                     href="tel:+919148063021" 
//                     className="bg-gray-100 hover:bg-gray-200 text-purple-700 px-4 md:px-6 py-2 md:py-3 rounded-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex items-center justify-center space-x-2 text-sm md:text-base font-semibold border-2 border-purple-300"
//                   >
//                     <Phone className="w-4 h-4" />
//                     <span className="hidden sm:inline">+91-9148063021</span>
//                     <span className="sm:hidden">Call</span>
//                   </a>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Mobile Menu Overlay */}
//       {mobileMenuOpen && (
//         <div 
//           className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
//           onClick={() => setMobileMenuOpen(false)}
//         ></div>
//       )}
//     </div>
//   );
// };

// export default Portfolio;

import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Linkedin, Github, User, Code, Database, Shield, Settings, Link, Menu, X } from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [visibleSections, setVisibleSections] = useState(new Set());
  const [typedText, setTypedText] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const roles = ['MERN Stack Developer'];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  // Security and Protection Features
  useEffect(() => {
    const handleContextMenu = (e) => {
      e.preventDefault();
      return false;
    };

    const handleKeyDown = (e) => {
      if (e.key === 'F12') {
        e.preventDefault();
        return false;
      }
      
      if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) {
        e.preventDefault();
        return false;
      }
      
      if (e.ctrlKey && e.key === 'u') {
        e.preventDefault();
        return false;
      }
      
      if (e.ctrlKey && e.key === 's') {
        e.preventDefault();
        return false;
      }
      
      if (e.key === 'PrintScreen') {
        e.preventDefault();
        return false;
      }
      
      if (e.altKey && e.key === 'Tab') {
        e.preventDefault();
        return false;
      }
      
      if (e.metaKey && e.shiftKey && e.key === 's') {
        e.preventDefault();
        return false;
      }
    };

    const handleSelectStart = (e) => {
      e.preventDefault();
      return false;
    };

    const handleDragStart = (e) => {
      e.preventDefault();
      return false;
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('selectstart', handleSelectStart);
    document.addEventListener('dragstart', handleDragStart);

    const images = document.querySelectorAll('img');
    images.forEach(img => {
      img.draggable = false;
      img.addEventListener('dragstart', handleDragStart);
    });

    console.clear();
    console.log('%cSTOP!', 'color: red; font-size: 50px; font-weight: bold;');
    console.log('%cThis is a browser feature intended for developers. Content is protected by copyright.', 'color: red; font-size: 16px;');

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('selectstart', handleSelectStart);
      document.removeEventListener('dragstart', handleDragStart);
    };
  }, []);

  useEffect(() => {
    const clearConsoleInterval = setInterval(() => {
      console.clear();
      console.log('%cWebsite content is protected!', 'color: red; font-size: 20px; font-weight: bold;');
    }, 5000);

    return () => clearInterval(clearConsoleInterval);
  }, []);

  // Typing animation effect
  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    let index = 0;
    const typingInterval = setInterval(() => {
      if (index <= currentRole.length) {
        setTypedText(currentRole.slice(0, index));
        index++;
      } else {
        clearInterval(typingInterval);
        setTimeout(() => {
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }, 2000);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, [currentRoleIndex]);

  // Handle scroll events
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'projects', 'skills', 'achievements', 'contact'];
      const scrollPosition = window.scrollY + 100;

      sections.forEach(sectionId => {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
          }

          const rect = element.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            setVisibleSections(prev => new Set([...prev, sectionId]));
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' }
  ];

  const projects = [
    {
      title: 'E-commerce Platform',
      description: 'Full-stack e-commerce solution with React frontend, Node.js backend, MongoDB database, and Razorpay payment integration.',
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Razorpay'],
      features: ['User Authentication', 'Payment Gateway', 'Admin Dashboard', 'Inventory Management']
    },
    {
      title: 'CRM System',
      description: 'Customer Relationship Management system with role-based access control, real-time notifications, and comprehensive analytics.',
      technologies: ['React.js', 'Node.js', 'MongoDB', 'JWT', 'Socket.io'],
      features: ['Role-based Access', 'Real-time Updates', 'Analytics Dashboard', 'Email Integration']
    },
    {
      title: 'Admin Dashboard',
      description: 'Comprehensive admin panel with data visualization, user management, and system monitoring capabilities.',
      technologies: ['React.js', 'Express.js', 'MongoDB', 'Chart.js'],
      features: ['Data Visualization', 'User Management', 'System Monitoring', 'Report Generation']
    }
  ];

  const achievements = [
    {
      icon: <Code className="w-6 h-6 md:w-8 md:h-8" />,
      title: 'Performance Optimization',
      description: 'Reduced database query response time by 40% through schema optimization and indexing strategies.'
    },
    {
      icon: <Shield className="w-6 h-6 md:w-8 md:h-8" />,
      title: 'Security Implementation',
      description: 'Successfully implemented JWT authentication and role-based authorization across multiple applications.'
    },
    {
      icon: <Database className="w-6 h-6 md:w-8 md:h-8" />,
      title: 'Payment Integration',
      description: 'Integrated multiple payment gateways (Razorpay, Stripe) with 99.9% transaction success rate.'
    },
    {
      icon: <Settings className="w-6 h-6 md:w-8 md:h-8" />,
      title: 'Scalable Architecture',
      description: 'Designed and developed scalable backend systems handling 10,000+ concurrent users.'
    }
  ];

  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: ['React.js', 'React Native', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Vite.js'],
      icon: <Code className="w-6 h-6 md:w-8 md:h-8" />
    },
    {
      title: 'Backend Development',
      skills: ['Node.js', 'Express.js', 'RESTful APIs', 'Middleware', 'API Design'],
      icon: <Settings className="w-6 h-6 md:w-8 md:h-8" />
    },
    {
      title: 'Database & Storage',
      skills: ['MongoDB', 'Database Design', 'Query Optimization', 'Schema Design'],
      icon: <Database className="w-6 h-6 md:w-8 md:h-8" />
    },
    {
      title: 'Authentication & Security',
      skills: ['JWT', 'Role-Based Access Control', 'Session Management', 'Security Best Practices'],
      icon: <Shield className="w-6 h-6 md:w-8 md:h-8" />
    },
    {
      title: 'DevOps & Tools',
      skills: ['Git', 'Visual Studio Code', 'Postman', 'AWS (Basics)', 'Agile Development'],
      icon: <Settings className="w-6 h-6 md:w-8 md:h-8" />
    },
    {
      title: 'Third-party Integration',
      skills: ['Razorpay', 'Stripe', 'Nodemailer', 'Textlocal API', 'Email/SMS Services'],
      icon: <Link className="w-6 h-6 md:w-8 md:h-8" />
    }
  ];

  return (
    <div className="w-full bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative select-none" 
         style={{
           userSelect: 'none',
           WebkitUserSelect: 'none',
           MozUserSelect: 'none',
           msUserSelect: 'none',
           WebkitTouchCallout: 'none',
           WebkitUserDrag: 'none',
           KhtmlUserSelect: 'none'
         }}
         onContextMenu={(e) => e.preventDefault()}
         onSelectStart={(e) => e.preventDefault()}
         onDragStart={(e) => e.preventDefault()}>
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="w-full px-4 md:px-6 py-4 flex justify-between items-center">
          <div className="text-slate-800 text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Kavana J S
          </div>
          
          {/* Desktop Navigation */}
          <ul className="hidden md:flex space-x-1">
            {navItems.map(item => (
              <li key={item.id}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  className={`text-slate-700 px-3 lg:px-4 py-2 rounded-lg transition-all duration-300 hover:bg-blue-50 text-sm lg:text-base font-medium ${
                    activeSection === item.id ? 'bg-blue-100 text-blue-700 shadow-md' : ''
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-slate-700 p-2 hover:bg-blue-50 rounded-lg transition-all duration-300"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-slate-200">
            <ul className="py-4">
              {navItems.map(item => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className={`w-full text-left px-6 py-3 text-slate-700 hover:bg-blue-50 transition-all duration-300 font-medium ${
                      activeSection === item.id ? 'bg-blue-50 border-r-4 border-blue-600 text-blue-700' : ''
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen w-full flex items-center justify-center px-4 md:px-6 py-10 md:py-16 relative overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse" style={{animationDelay: '4s'}}></div>
        </div>

        <div className="w-full max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            
            {/* Left Column - Profile Image */}
            <div className="flex justify-center lg:justify-start lg:pl-8 xl:pl-16 order-1 lg:order-1">
              <div className="relative">
                {/* Decorative rings */}
                <div className="absolute inset-0 -m-4 rounded-full bg-gradient-to-r from-blue-400 to-indigo-500 opacity-20 blur-2xl animate-pulse"></div>
                <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-8 border-white shadow-2xl bg-gradient-to-br from-slate-100 to-slate-200">
                  <div className="w-full h-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
                    <img 
                      src="/img/kavana.jpg" 
                      alt="Kavana J S" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Content */}
            <div className="space-y-6 md:space-y-8 text-center lg:text-left order-2 lg:order-2">
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold bg-gradient-to-r from-slate-800 via-blue-700 to-indigo-700 bg-clip-text text-transparent leading-tight">
                Kavana J S
              </h1>
              
              <div className="text-xl md:text-2xl lg:text-3xl text-blue-700 h-12 md:h-16 flex items-center justify-center lg:justify-start px-4 lg:px-0 font-semibold">
                <span className="pr-2 md:pr-4">
                  {typedText}
                </span>
                {/* <span className="animate-pulse">|</span> */}
              </div>
              
              <p className="text-base md:text-lg lg:text-xl text-slate-700 leading-relaxed max-w-2xl mx-auto lg:mx-0 px-4 lg:px-0">
                MCA graduate with 2+ years of professional experience in MERN stack development. I create scalable web and mobile applications and robust backend systems that drive business growth.
              </p>
              
              <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-4 md:gap-6 text-slate-700 py-4 md:py-0">
                <div className="flex items-center justify-center lg:justify-start space-x-2 md:space-x-3 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
                  <div className="w-2 h-2 md:w-3 md:h-3 bg-blue-500 rounded-full animate-pulse"></div>
                  <span className="font-semibold text-sm md:text-base">2+ Years Experience</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start space-x-2 md:space-x-3 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
                  <div className="w-2 h-2 md:w-3 md:h-3 bg-indigo-500 rounded-full animate-pulse"></div>
                  <span className="font-semibold text-sm md:text-base">MCA Graduate</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start space-x-2 md:space-x-3 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
                  <div className="w-2 h-2 md:w-3 md:h-3 bg-purple-500 rounded-full animate-pulse"></div>
                  <span className="font-semibold text-sm md:text-base">Bengaluru Based</span>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center lg:justify-start pt-0 px-4 lg:px-0">
                <a 
                  href="mailto:kavanajs0692@gmail.com" 
                  className="group bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 md:px-8 py-3 md:py-4 rounded-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex items-center justify-center space-x-2 md:space-x-3 text-base md:text-lg font-semibold"
                >
                  <Mail className="w-5 h-5 md:w-6 md:h-6" />
                  <span>Email Me</span>
                </a>
                {/* <a 
                  href="tel:+919148063021" 
                  className="group bg-white hover:bg-slate-50 text-slate-700 px-6 md:px-8 py-3 md:py-4 rounded-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex items-center justify-center space-x-2 md:space-x-3 text-base md:text-lg font-semibold border-2 border-slate-300"
                >
                  <Phone className="w-5 h-5 md:w-6 md:h-6" />
                  <span className="hidden sm:inline">+91-9148063021</span>
                  <span className="sm:hidden">Call Me</span>
                </a> */}
              </div>
              
              <div className="pt-4">
                <p className="text-slate-600 mb-4 text-sm md:text-base font-medium">Connect with me</p>
                <div className="flex justify-center lg:justify-start space-x-4 md:space-x-6">
                  <a
                    href="https://www.linkedin.com/in/kavana-j-s-180333245/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-600 text-white p-3 md:p-4 rounded-xl hover:-translate-y-1 transition-all duration-300 hover:shadow-xl group"
                  >
                    <Linkedin className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform duration-200" />
                  </a>
                  <a
                    href="https://github.com/KavanaJS12"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-slate-800 text-white p-3 md:p-4 rounded-xl hover:-translate-y-1 transition-all duration-300 hover:shadow-xl group"
                  >
                    <Github className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform duration-200" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="w-full flex items-center justify-center px-4 py-12 md:py-16 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-transparent"></div>
        <div className={`bg-white/80 backdrop-blur-sm rounded-3xl p-6 md:p-12 shadow-2xl border border-slate-200 transition-all duration-700 w-full relative z-10 ${
          visibleSections.has('about') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>                    
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent">
              About Me
            </h2>
            <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mb-4 md:mb-6"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-4 flex items-center">
                <User className="w-5 h-5 md:w-6 md:h-6 mr-3 text-blue-600" />
                Professional Journey
              </h3>
              <p className="text-base md:text-lg text-slate-700 leading-relaxed mb-4 md:mb-6">
                I'm a dedicated MERN Stack Developer based in Bengaluru with a passion for creating innovative web solutions. With 2 years of hands-on experience, I specialize in backend development using Node.js, Express.js, and MongoDB.
              </p>
              <p className="text-base md:text-lg text-slate-700 leading-relaxed">
                My expertise includes building scalable applications, implementing secure authentication systems, and integrating complex payment gateways. I focus on performance optimization and security best practices in every project.
              </p>
            </div>
            
            <div className="space-y-4 md:space-y-6">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 md:p-6 rounded-2xl border border-blue-200 shadow-lg">
                <h4 className="text-lg md:text-xl font-semibold text-slate-800 mb-3 flex items-center">
                  <Code className="w-4 h-4 md:w-5 md:h-5 mr-2 text-blue-600" />
                  Specializations
                </h4>
                <ul className="space-y-2 text-slate-700 text-sm md:text-base">
                  <li className="flex items-center"><span className="text-blue-600 mr-2">▸</span> Backend Architecture & API Development</li>
                  <li className="flex items-center"><span className="text-blue-600 mr-2">▸</span> Database Design & Optimization</li>
                  <li className="flex items-center"><span className="text-blue-600 mr-2">▸</span> Payment Gateway Integration</li>
                  <li className="flex items-center"><span className="text-blue-600 mr-2">▸</span> Authentication & Security Systems</li>
                </ul>
              </div>
              
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 md:p-6 rounded-2xl border border-green-200 shadow-lg">
                <h4 className="text-lg md:text-xl font-semibold text-slate-800 mb-3 flex items-center">
                  <MapPin className="w-4 h-4 md:w-5 md:h-5 mr-2 text-green-600" />
                  Location & Availability
                </h4>
                <p className="text-slate-700 text-sm md:text-base">Based in Bengaluru, Karnataka, India</p>
                {/*<p className="text-green-600 font-semibold text-sm md:text-base mt-2">✓ Available for new opportunities</p>*/}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="w-full flex items-center justify-center px-4 py-12 md:py-16">
        <div className={`bg-white/80 backdrop-blur-sm rounded-3xl p-6 md:p-12 shadow-2xl border border-slate-200 transition-all duration-700 w-full ${
          visibleSections.has('experience') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent">
              Work Experience
            </h2>
            <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mb-4 md:mb-6"></div>
          </div>
          
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-6 md:p-8 border-l-8 border-blue-600 shadow-xl">
            <div className="flex flex-col lg:flex-row justify-between items-start mb-4 md:mb-6">
              <div className="flex-1">
                <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-2">
                  MERN Stack Developer
                </h3>
                <p className="text-lg md:text-xl font-semibold text-blue-700 mb-2">
                  Excerpt Technologies Private Limited
                </p>
                <p className="text-slate-600 text-base md:text-lg flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  Bengaluru, India
                </p>
              </div>
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 md:px-6 py-2 md:py-3 rounded-xl font-semibold mt-4 lg:mt-0 text-sm md:text-base shadow-lg">
                Sep 2023 - Present
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6 md:gap-8">
              <div>
                <h4 className="text-base md:text-lg font-semibold text-slate-800 mb-4 flex items-center">
                  <Settings className="w-4 h-4 md:w-5 md:h-5 mr-2 text-blue-600" />
                  Core Responsibilities
                </h4>
                <ul className="space-y-2 md:space-y-3 text-slate-700 text-sm md:text-base">
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2 md:mr-3 mt-1">▸</span>
                    <span>Designing efficient MongoDB schemas and query optimization</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2 md:mr-3 mt-1">▸</span>
                    <span>Developing and consuming RESTful APIs</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2 md:mr-3 mt-1">▸</span>
                    <span>Implementing authentication and authorization systems</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-base md:text-lg font-semibold text-slate-800 mb-4 flex items-center">
                  <Code className="w-4 h-4 md:w-5 md:h-5 mr-2 text-indigo-600" />
                  Project Types
                </h4>
                <ul className="space-y-2 md:space-y-3 text-slate-700 text-sm md:text-base">
                  <li className="flex items-start">
                    <span className="text-indigo-600 mr-2 md:mr-3 mt-1">▸</span>
                    <span>E-commerce platforms with payment integration</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-600 mr-2 md:mr-3 mt-1">▸</span>
                    <span>CRM systems with advanced features</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-600 mr-2 md:mr-3 mt-1">▸</span>
                    <span>Admin dashboards with analytics</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-600 mr-2 md:mr-3 mt-1">▸</span>
                    <span>Third-party service integrations</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="w-full flex items-center justify-center px-4 py-12 md:py-16 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/30 to-transparent"></div>
        <div className={`bg-white/80 backdrop-blur-sm rounded-3xl p-6 md:p-12 shadow-2xl border border-slate-200 transition-all duration-700 w-full relative z-10 ${
          visibleSections.has('projects') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mb-4 md:mb-6"></div>
            <p className="text-lg md:text-xl text-slate-600">Showcase of my development expertise</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-4 md:p-6 hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl border-2 border-slate-200 group">
                <div className="h-2 w-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mb-4"></div>
                <h3 className="text-lg md:text-xl font-bold text-slate-800 mb-3 group-hover:text-blue-700 transition-colors">{project.title}</h3>
                <p className="text-slate-700 mb-4 leading-relaxed text-sm md:text-base">{project.description}</p>
                
                <div className="mb-4">
                  <h4 className="text-xs md:text-sm font-semibold text-slate-600 mb-2">Technologies:</h4>
                  <div className="flex flex-wrap gap-1 md:gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-2 md:px-3 py-1 rounded-lg text-xs font-medium shadow-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-xs md:text-sm font-semibold text-slate-600 mb-2">Key Features:</h4>
                  <ul className="text-xs md:text-sm text-slate-600 space-y-1">
                    {project.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <span className="text-green-600 mr-2 font-bold">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="w-full flex items-center justify-center px-4 py-12 md:py-16">
        <div className={`bg-white/80 backdrop-blur-sm rounded-3xl p-6 md:p-12 shadow-2xl border border-slate-200 transition-all duration-700 w-full ${
          visibleSections.has('skills') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent">
              Technical Skills
            </h2>
            <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mb-4 md:mb-6"></div>
            <p className="text-lg md:text-xl text-slate-600">Technologies and tools I master</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {skillCategories.map((category, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-4 md:p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border-2 border-blue-200 group"
              >
                <div className="text-blue-600 mb-3 md:mb-4 flex justify-center group-hover:scale-110 transition-transform">{category.icon}</div>
                <h3 className="text-lg md:text-xl font-bold text-slate-800 mb-3 md:mb-4">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-1 md:gap-2 justify-center">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="bg-white text-slate-700 px-2 md:px-3 py-1 md:py-2 rounded-lg text-xs md:text-sm font-medium hover:scale-105 transition-transform duration-200 shadow-sm border border-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="w-full flex items-center justify-center px-4 py-12 md:py-16 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-50/30 to-transparent"></div>
        <div className={`bg-white/80 backdrop-blur-sm rounded-3xl p-6 md:p-12 shadow-2xl border border-slate-200 transition-all duration-700 w-full relative z-10 ${
          visibleSections.has('achievements') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent">
              Key Achievements
            </h2>
            <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mb-4 md:mb-6"></div>
            <p className="text-lg md:text-xl text-slate-600">Milestones in my development journey</p>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="bg-gradient-to-br from-white to-blue-50 rounded-2xl p-6 md:p-8 hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl border-2 border-blue-200 group">
                <div className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-3 rounded-xl inline-block mb-4 group-hover:scale-110 transition-transform shadow-lg">{achievement.icon}</div>
                <h3 className="text-lg md:text-xl font-bold text-slate-800 mb-3">{achievement.title}</h3>
                <p className="text-slate-700 leading-relaxed text-sm md:text-base">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="w-full flex items-center justify-center px-4 py-12 md:py-16">
        <div className={`bg-white/80 backdrop-blur-sm rounded-3xl p-6 md:p-12 shadow-2xl border border-slate-200 transition-all duration-700 w-full ${
          visibleSections.has('contact') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent">
              Let's Connect
            </h2>
            <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mb-4 md:mb-6"></div>
            <p className="text-lg md:text-xl text-slate-600">Ready to start your next project?</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-4 md:mb-6">Get In Touch</h3>
              <p className="text-base md:text-lg text-slate-700 leading-relaxed mb-6 md:mb-8">
                I'm always interested in new opportunities and challenging projects. Whether you're looking for a skilled MERN stack developer or want to collaborate on innovative web solutions, I'd love to hear from you.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-4 bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-xl border border-blue-200">
                  <div className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-3 rounded-xl shadow-lg">
                    <Mail className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 text-sm md:text-base">Email</p>
                    <p className="text-slate-600 text-sm md:text-base">kavanajs0692@gmail.com</p>
                  </div>
                </div>
                
                {/* <div className="flex items-center space-x-4 bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
                  <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white p-3 rounded-xl shadow-lg">
                    <Phone className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 text-sm md:text-base">Phone</p>
                    <p className="text-slate-600 text-sm md:text-base">+91-9148063021</p>
                  </div>
                </div> */}
                
                <div className="flex items-center space-x-4 bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-xl border border-purple-200">
                  <div className="bg-gradient-to-br from-purple-500 to-pink-600 text-white p-3 rounded-xl shadow-lg">
                    <MapPin className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 text-sm md:text-base">Location</p>
                    <p className="text-slate-600 text-sm md:text-base">Bengaluru, Karnataka, India</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-4 md:space-y-6">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 md:p-8 text-center border-2 border-blue-200 shadow-xl">
                <h4 className="text-lg md:text-xl font-bold text-slate-800 mb-4">Connect with me</h4>
                <div className="flex justify-center space-x-4 md:space-x-6">
                  <a
                    href="https://www.linkedin.com/in/kavana-j-s-180333245/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-600 text-white p-3 md:p-4 rounded-xl hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl group"
                  >
                    <Linkedin className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform duration-200" />
                  </a>
                  <a
                    href="https://github.com/KavanaJS12"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-slate-800 text-white p-3 md:p-4 rounded-xl hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl group"
                  >
                    <Github className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform duration-200" />
                  </a>
                </div>
              </div>

              <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-6 md:p-8 text-center border-2 border-slate-200 shadow-xl">
                <h4 className="text-lg md:text-xl font-bold text-slate-800 mb-4">Quick Actions</h4>
                <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                  <a 
                    href="mailto:kavanajs0692@gmail.com" 
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-4 md:px-6 py-2 md:py-3 rounded-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex items-center justify-center space-x-2 text-sm md:text-base font-semibold"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send Email</span>
                  </a>
                  {/* <a 
                    href="tel:+919148063021" 
                    className="bg-white hover:bg-slate-50 text-slate-700 px-4 md:px-6 py-2 md:py-3 rounded-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex items-center justify-center space-x-2 text-sm md:text-base font-semibold border-2 border-slate-300"
                  >
                    <Phone className="w-4 h-4" />
                    <span className="hidden sm:inline">+91-9148063021</span>
                    <span className="sm:hidden">Call</span>
                  </a> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-8 bg-slate-800 text-white text-center">
        <p className="text-sm md:text-base">© 2025 Kavana J S. All rights reserved.</p>
        
      </footer>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default Portfolio;