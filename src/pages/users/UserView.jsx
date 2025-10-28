import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getUserById } from "../../api/userApi";

function UserView() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    const data = await getUserById(id);
    setUser(data);
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="container">
      <h2>User Details</h2>
      <p>
        <strong>Name:</strong> {user.name}
      </p>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>Status:</strong> {user.isActive ? "Active" : "Inactive"}
      </p>
      <Link to={`/users/${user._id}/edit`}>Edit</Link> |{" "}
      <Link to="/users">Back to List</Link>
    </div>
  );
}

export default UserView;
