function One() {
  return (
    <>
    <h1 className="text-center text-2xl font-bold pt-12.5 mb-12.5">Свитшот Sweet Shot</h1>
    <div className="min-h-screen flex justify-center">

      {/* Фото */}
      <div className="w-134 h-182.25">
        <img
          src="/image.png"
          alt="Product"
          className="w-full h-screen object-cover"
        />
      </div>

      {/* Правая часть */}
      <div className="w-1/2 bg-black text-white p-16 flex flex-col justify-center">

        {/* Цена */}
        <div className="flex items-center gap-5">
          <span className="text-5xl font-light text-[#b4a48d]">$311</span>
          <span className="text-3xl text-gray-500 line-through">$450</span>
        </div>

        {/* Размер */}
        <div className="mt-16">
          <p className="uppercase text-xs tracking-[4px] text-gray-500 mb-6">
            Size
          </p>

          <div className="flex gap-6">
            {["S", "M", "L", "XL"].map((size) => (
              <button
                key={size}
                className={`text-lg transition ${
                  size === "M"
                    ? "text-white border-b border-white"
                    : "text-gray-500 hover:text-white"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Цвет */}
        <div className="mt-16">
          <p className="uppercase text-xs tracking-[4px] text-gray-500 mb-6">
            Color
          </p>

          <div className="flex gap-5">
            <button className="w-10 h-10 rounded-full bg-[#b29b97]"></button>
            <button className="w-10 h-10 rounded-full bg-[#d8d8d8]"></button>
            <button className="w-10 h-10 rounded-full bg-[#ff9aa5]"></button>
            <button className="w-10 h-10 rounded-full bg-[#ffc98d]"></button>
          </div>
        </div>

        {/* Количество + Корзина */}
        <div className="flex items-center gap-4 mt-20">
          <div className="w-16 h-16 border border-gray-500 flex items-center justify-center text-xl">
            1
          </div>

          <button className="flex-1 h-16 bg-[#91b4ba] hover:bg-[#7ca5ac] transition">
            Добавить в корзину
          </button>
        </div>

      </div>
    </div>
    </>
  );
}

export default One;