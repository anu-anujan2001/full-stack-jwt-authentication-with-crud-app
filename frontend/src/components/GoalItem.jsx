import { deleteGoal } from "../features/goals/goalSlice";
import { useDispatch } from "react-redux";

function GoalItem({ goal }) {
  const dispatch = useDispatch();

  return (
    <div className="bg-white shadow-md rounded-xl p-5 border border-gray-200 hover:shadow-lg transition duration-300">
      <h3 className="text-xl font-bold text-gray-800 mb-2">{goal.title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed mb-4">{goal.description}</p>

      <p>
        <span className="text-gray-500 text-xs">Created on: </span>
        <span className="text-gray-700 text-xs">
          {new Date(goal.createdAt).toLocaleDateString()} at {new Date(goal.createdAt).toLocaleTimeString()}
        </span>
      </p>

      <p className="mb-4">
        <span className="text-gray-500 text-xs">Last updated: </span>
        <span className="text-gray-700 text-xs">
          {new Date(goal.updatedAt).toLocaleDateString()} at {new Date(goal.updatedAt).toLocaleTimeString()}
        </span>
      </p>

      <div className="flex gap-3">
        <button
          type="button"
          className="px-4 py-2 rounded-lg bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition"
          onClick={() => dispatch(deleteGoal(goal._id))}
        >
          Delete
        </button>

        <button
          type="button"
          className="px-4 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 transition"
        >
          Edit
        </button>
      </div>
    </div>
  );
}

export default GoalItem;