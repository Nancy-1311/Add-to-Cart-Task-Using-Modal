  const Navbar = ({ cartCount, openCart }) => {
  return (
    <nav className="flex justify-between items-center bg-blue-600 p-4 text-white">
      <h1 className="text-xl font-bold">Fake Store</h1>
      <button
        onClick={openCart}
        className="bg-white text-blue-600 px-4 py-2 rounded"
      >
        Cart ({cartCount})
      </button>
    </nav>
  );
};

export default Navbar;
