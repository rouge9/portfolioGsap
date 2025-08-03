import NavBar from "./components/shared/NavBar";

function App() {
  return (
    <main className="">
      <NavBar />
      <div id="hero" className="flex items-center justify-center h-screen">
        <h1 className="text-3xl font-bold underline">Hello world!</h1>
      </div>
      <div id="services" className="flex items-center justify-center h-screen">
        <h1 className="text-3xl font-bold underline">Hello world!</h1>
      </div>
      <div id="about" className="flex items-center justify-center h-screen">
        <h1 className="text-3xl font-bold underline">Hello world!</h1>
      </div>
    </main>
  );
}

export default App;
