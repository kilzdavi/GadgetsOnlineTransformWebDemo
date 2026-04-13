import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchCategories } from '../store/categoriesSlice';

function CategoryMenu() {
  const dispatch = useDispatch();
  const { items: categories, status, error } = useSelector((state) => state.categories);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchCategories());
    }
  }, [status, dispatch]);

  if (status === 'loading') {
    return (
      <ul className="font-sans list-none border-r border-dotted border-primary pr-2.5 mr-6 float-left m-0">
        <li className="text-secondary">Loading...</li>
      </ul>
    );
  }

  if (status === 'failed') {
    return (
      <ul className="font-sans list-none border-r border-dotted border-primary pr-2.5 mr-6 float-left m-0">
        <li className="text-red-500">Error: {error}</li>
      </ul>
    );
  }

  return (
    <ul className="font-sans list-none border-r border-dotted border-primary pr-2.5 mr-6 float-left m-0">
      {categories.map((category) => (
        <li key={category.categoryId}>
          <Link
            to={`/store/browse?category=${encodeURIComponent(category.name)}`}
            className="text-secondary no-underline font-normal hover:text-accent-hover"
          >
            {category.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default CategoryMenu;
