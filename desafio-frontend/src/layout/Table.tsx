import styles from './Table.module.scss';

function Table() {
    return (
      <table className={styles.table}>
        <tr className={styles.tableHeader}>
          <th>ID</th>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Title</th>
          <th>Date</th>
          <th>Age</th>
          <th>Actions</th>
        </tr>
        <tr>
          <td>1</td>
          <td>Jhon</td>
          <td>James</td>
          <td>Manager</td>
          <td>11/02/2023</td>
          <td>30</td>
          <td><a>ViewProfile</a></td>
        </tr>
      </table>
    );
}

export default Table