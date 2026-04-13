import { useEffect } from 'react';

function ContactPage() {
  const title = 'Contact';
  const message = 'Your contact page.';

  useEffect(() => {
    document.title = title;
  }, []);

  return (
    <div className="py-4">
      <h2 className="text-2xl text-primary mb-2.5 italic font-bold">{title}.</h2>
      <h3 className="text-lg text-secondary mb-2.5 italic font-bold">{message}</h3>

      <address className="not-italic mb-4 leading-relaxed">
        One Microsoft Way<br />
        Redmond, WA 98052-6399<br />
        <abbr title="Phone" className="font-bold">P:</abbr>{' '}
        425.555.0100
      </address>

      <address className="not-italic leading-relaxed">
        <strong>Support:</strong>{' '}
        <a
          href="mailto:Support@example.com"
          className="text-accent no-underline font-bold hover:text-gray-700"
        >
          Support@example.com
        </a>
        <br />
        <strong>Marketing:</strong>{' '}
        <a
          href="mailto:Marketing@example.com"
          className="text-accent no-underline font-bold hover:text-gray-700"
        >
          Marketing@example.com
        </a>
      </address>
    </div>
  );
}

export default ContactPage;
