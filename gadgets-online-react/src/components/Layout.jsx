import { Link, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import CategoryMenu from './CategoryMenu';
import logoImg from '../assets/images/logo.png';

function Layout() {
  const { isAuthenticated, username } = useSelector((state) => state.auth);

  return (
    <div className="font-sans text-sm bg-white px-[6%]">
      {/* Header - replaces #header from _Layout.cshtml */}
      <div className="float-left w-full border-b border-dotted border-primary mb-2.5 mt-2.5">
        <h1 className="text-lg float-left bg-no-repeat pl-[85px] pt-[45px] pb-[5px]" style={{ backgroundImage: `url(${logoImg})` }}>
          <Link to="/" className="text-primary no-underline font-bold">
            Welcome to Gadgets Online!
          </Link>
        </h1>

        {/* Navigation - replaces #navlist */}
        <ul className="float-right list-none m-0 p-0">
          {isAuthenticated && (
            <li className="inline">
              <span className="border-l border-dotted border-secondary px-2.5 mt-2.5 text-secondary float-left text-base">
                Welcome {username}
              </span>
            </li>
          )}
          <li className="inline">
            <Link
              to="/"
              className="border-l border-dotted border-secondary px-2.5 mt-2.5 text-secondary no-underline float-left text-base hover:text-accent"
            >
              Home
            </Link>
          </li>
          <li className="inline">
            <Link
              to="/shoppingcart"
              className="border-l border-dotted border-secondary px-2.5 mt-2.5 text-secondary no-underline float-left text-base hover:text-accent"
            >
              ShoppingCart
            </Link>
          </li>
        </ul>
      </div>

      {/* Category Menu - replaces @await Component.InvokeAsync("CategoryMenu") */}
      <CategoryMenu />

      {/* Main content - replaces @RenderBody() */}
      <div className="overflow-hidden p-0 pb-4 pl-2.5 float-left">
        <Outlet />
      </div>

      {/* Footer - replaces #footer */}
      <div className="clear-both p-2.5 text-right border-t border-dotted border-secondary border-b font-serif">
        <a
          href="https://aws.amazon.com/developer/language/net/"
          className="text-accent no-underline font-bold hover:text-gray-700"
        >
          AWS ❤️ ASP.NET
        </a>
      </div>
    </div>
  );
}

export default Layout;
