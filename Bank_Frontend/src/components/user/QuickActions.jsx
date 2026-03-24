import { Link } from "react-router-dom";

const QuickActions = () => {
  return (
    <div className="bg-white shadow-md rounded-xl p-6">
      <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>

      <div className="grid grid-cols-2 gap-4">
        <Link to="/transfer" className=" border-2 border-blue-600 text-blue-600 p-3 rounded text-center">
          Transfer
        </Link>
        <Link to="/transactions-history" className=" border-2 border-blue-600 text-blue-600 p-3 rounded text-center">
          History
        </Link>
        <Link to="/user/show/link-accounts" className=" border-2 border-blue-600 text-blue-600 p-3 rounded text-center">
          Linked Accounts
        </Link>
      </div>
    </div>
  );
};

export default QuickActions;