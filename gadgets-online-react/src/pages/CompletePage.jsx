import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function CompletePage() {
  const { id } = useParams();

  useEffect(() => {
    document.title = 'Checkout Complete';
  }, []);

  return (
    <div className="py-4">
      <h2 className="text-primary mb-2.5 text-base italic font-bold">
        Checkout Complete
      </h2>

      <p className="mb-4">
        Thanks for your order! Your order number is: 000-176-54-{id}
      </p>

      <p className="mb-4">
        You know this is a demo application, right?<br />
        Nothing is gonna get shipped. Try the{' '}
        <a
          href="http://www.amazon.com"
          className="text-accent no-underline font-bold hover:text-gray-700"
        >
          everything store
        </a>{' '}
        for real shopping!
      </p>

      <p>
        Go back to{' '}
        <Link
          to="/"
          className="text-accent no-underline font-bold hover:text-gray-700"
        >
          home page
        </Link>{' '}
        !
      </p>
    </div>
  );
}

export default CompletePage;
