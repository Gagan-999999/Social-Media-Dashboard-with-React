import Followers from "./feature/dashboard/Followers";
import Overview from "./feature/dashboard/Overview";
import Header from "./ui/Header";

function App() {
  return (
    <div className="relative z-10 mx-auto max-w-300">
      <Header />
      <main>
        <Followers />
        <Overview />
      </main>
    </div>
  );
}

export default App;
