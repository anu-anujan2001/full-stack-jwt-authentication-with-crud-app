import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import GoalForm from "../components/GoalForm";
import { getGoals, reset } from "../features/goals/goalSlice";
import { toast } from "react-toastify";
import Spinner from "../components/Spinner";
import GoalItem from "../components/GoalItem";

function Dashboard() {
  const { user } = useSelector((state) => state.auth);
  const { goals, isLoading, isError, message } = useSelector((state) => state.goals);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    dispatch(getGoals());
  }, [user, navigate, dispatch]);

  useEffect(() => {
    if (isError && message) {
      toast.error(message);
      dispatch(reset());
    }
  }, [isError, message, dispatch]);

  if (isLoading) {
    return <Spinner />;
  }

  return (
    <div>
      <h1 className="text-4xl font-bold text-center mt-10">
        Welcome to {user && user.name}
      </h1>

      <p className="text-center text-gray-600 mt-4">
        This is your personal space to manage your goals and track your progress.
      </p>

      <GoalForm />

      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-4">Your Goals</h2>

        {goals.length > 0 ? (
          goals.map((goal) => <GoalItem key={goal._id} goal={goal} />)
        ) : (
          <p className="text-gray-600">You have no goals yet.</p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;