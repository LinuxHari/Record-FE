import Sidebar from "../_components/Sidebar";
import NewChat from "../_components/NewChat";

const NewChatPage = () => {
  return (
    <div className="h-screen overflow-hidden flex">
      <Sidebar />
      <NewChat />
    </div>
  );
};

export default NewChatPage;
