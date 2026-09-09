import styles from './Table.module.scss';
import { Link } from 'react-router-dom';

 // Definindo a interface para o tipo de usuário
 interface PropsUser {
    id: string;
    firstName: string;
    lastName: string;
    title: string;
    date: string;
    age: number;
 }

 interface TableProps {
  users: PropsUser[];
}

function Table({ users }: TableProps) { 
  return (    
    <table className={styles.table}>
      <thead>
        <tr className={styles.tableHeader}>
          <th>ID</th>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Title</th>
          <th>Date</th>
          <th>Age</th>
          <th>Actions</th>
        </tr>
      </thead> 
      <tbody className={styles.tableBody}>         
        {users.map((user, index) => ( 
          <tr key={user.id ? `${user.id}-${index}` : index}>
            <td>{user.id || 'N/A'}</td>
            <td>{user.firstName}</td>
            <td>{user.lastName}</td>
            <td>{user.title}</td>
            <td>{user.date}</td>
            <td>{user.age}</td>           
            <td>
              <Link className={styles.linkProfile} to={`/profiledetails/${user.id}`}>
                View Profile
              </Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
export default Table