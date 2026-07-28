import { useState } from 'react';
import { useUsers } from '../../hooks/useUsers';
import { SearchBar } from '../../components/SearchBar/SearchBar';
import { UserList } from '../../components/UserList/UserList';
import { Pagination } from '../../components/Pagination/Pagination';
import styles from './HomePage.module.scss';

export function HomePage() {
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  const { users, totalPages, isLoading, isError } = useUsers(page, searchTerm);

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setPage(1);
  };

  return (
    <div className={styles.content}>
      <SearchBar value={searchTerm} onChange={handleSearchChange} />

      <UserList
        users={users}
        isLoading={isLoading}
        isError={isError}
      />

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  );
}
