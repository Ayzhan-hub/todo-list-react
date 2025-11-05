import CategoryItem from "./CategoryItem";

export default function CategoriesList({ categories, activeCategory, setActiveCategory }) {
  return (
    <ul className="todo-categories">
      {categories.map((item, idx) => (
        <CategoryItem
          key={item}
          title={item}
          index={idx}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />
      ))}
    </ul>
  );
}
