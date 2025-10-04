import React from 'react';
import User from '../User/User';
import { useLoaderData } from 'react-router';

const Users = () => {

  const users = useLoaderData();
  console.log(users)

  return (
    <div>
      <h2>This is Users page</h2>
      <div>
        {
          users.map(user => <User key={user.id} user={user}></User>)
        }
      </div>
    </div>
  );
};

export default Users;