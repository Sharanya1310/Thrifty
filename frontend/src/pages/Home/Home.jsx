import { useParams } from "react-router-dom";
import Header from "../../components/Header";

const Home = () => {
  const { keyword } = useParams();

  return (
    <div className="bg-black min-h-screen">
      <Header keyword={keyword} />
    </div>
  );
};

export default Home;
