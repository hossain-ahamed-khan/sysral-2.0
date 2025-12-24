import { FaCode, FaMobileAlt, FaPaintBrush, FaCloud } from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      icon: <FaCode className="h-8 w-8" />,
      title: 'Web Development',
      description: 'Modern, responsive websites and web applications using cutting-edge technologies.',
      features: ['React/Next.js', 'JavaScript', 'Tailwind CSS', 'API Integration'],
    },
    {
      icon: <FaMobileAlt className="h-8 w-8" />,
      title: 'Mobile Applications',
      description: 'Cross-platform mobile apps that deliver exceptional user experiences.',
      features: ['React Native', 'iOS & Android', 'PWA', 'Offline Support'],
    },
    {
      icon: <FaPaintBrush className="h-8 w-8" />,
      title: 'UI/UX Design',
      description: 'Beautiful and intuitive interfaces that enhance user engagement.',
      features: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
    },
    {
      icon: <FaCloud className="h-8 w-8" />,
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and deployment solutions.',
      features: ['AWS/Azure', 'Docker', 'CI/CD', 'Serverless'],
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Our Services
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Professional Solutions for Your Business
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            We offer a comprehensive suite of services to help you succeed in the digital landscape.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative rounded-2xl border border-gray-200 bg-white p-8 shadow-lg transition-all hover:shadow-2xl hover:scale-105"
            >
              <div className="mb-6 inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 p-3 text-white">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900">{service.title}</h3>
              <p className="mt-3 text-gray-600">{service.description}</p>
              <ul className="mt-6 space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-500">
                    <svg className="mr-2 h-4 w-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;