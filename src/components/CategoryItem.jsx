export default function CategoryItem({ activeCategory, setActiveCategory, title, index }) {
  return (
    <li
      onClick={() => setActiveCategory(index)}
      className={
        activeCategory === index
          ? "todo-categories-btn todo-categories-btn__active"
          : "todo-categories-btn"
      }
    >
      {title}
    </li>
  );
}
