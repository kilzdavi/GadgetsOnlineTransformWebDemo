import { useEffect } from 'react';

function AboutPage() {
  const title = 'About';
  const message = 'Your application description page.';

  useEffect(() => {
    document.title = title;
  }, []);

  return (
    <div className="py-4">
      <h2 className="text-2xl text-primary mb-2.5 italic font-bold">{title}.</h2>
      <h3 className="text-lg text-secondary mb-2.5 italic font-bold">{message}</h3>
      <p className="mb-4 text-primary">Use this area to provide additional information.</p>
    </div>
  );
}

export default AboutPage;
