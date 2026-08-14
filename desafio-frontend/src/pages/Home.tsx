import Container from '../layout/Container';
import styles from './Home.module.scss';
import Search from '../layout/Search';
import Table from '../layout/Table';
import { useQuery, keepPreviousData  } from '@tanstack/react-query';
import axios from 'axios';
import { useState } from 'react';
import Pagination from '../layout/Pagination';

// Definindo a interface para o tipo de usuário retornado pela API do randomuser.me
interface ApiUser {
  login: { uuid: string };
  name: {
    title: string;
    first: string;
    last: string;
  };
  dob: {
    date: string;
    age: number;
  };
}

// Definindo a interface para o tipo de resposta da API
interface ApiResponse {
  results: ApiUser[];
  info: {
    page: number;
    results: number;
    seed: string;
    version: string;
  };
}

// Definindo a interface para o tipo de usuário
interface User {
    id: string;
    firstName: string;
    lastName: string;
    title: string;
    date: string;
    age: number;
 }

 async function fetchUsers(page: number): Promise<User[]> {
  try {
   const response = await axios.get<ApiResponse>(
      `https://randomuser.me/api/?results=4&nat=us&page=${page}`
    );
        
    console.log("Dados recebidos da API:", response.data);
       
    // Executa o map com segurança
    return response.data.results.map((apiUser) => ({
      id: apiUser.login?.uuid || '',
      firstName: apiUser.name?.first || '',
      lastName: apiUser.name?.last || '',
      title: apiUser.name?.title || '',
      date: apiUser.dob?.date ? new Date(apiUser.dob.date).toLocaleDateString('pt-BR') : '', 
      age: apiUser.dob?.age || 0
    }));
    
  } catch (error) {
    console.error("Erro crítico dentro de fetchUsers:", error);
    throw error; 
  }
}

function Home() { 
  const [page, setPage] = useState(1);

  const { data: users = [], isPlaceholderData, isFetching} = useQuery<User[]>({
    queryKey: ['usersList', page],
    queryFn: () => fetchUsers(page),
    placeholderData: keepPreviousData,

  });  
  
  return (
    <Container>
      <div className={styles.titleContainer}>
        <h1 className={styles.title}>Find People</h1>  
      </div>       
      <div className={styles.searchContainer}>
        <Search />
      </div>     
      <div className={styles.tableContainer}>
        {users.length > 0 ? (<Table users={users} />) 
        : (<>
          <h1 className={styles.noUsers}>Nenhum usuário encontrado</h1>           
          <h2 className={styles.subtitle}>Tente novamente utilizando outro termo</h2>
        </>)}
      </div> 
      <Pagination
          currentPage={page}
          totalPages={5}
          onPageChange={(newPage) => {
            if (!isPlaceholderData) {
              setPage(newPage);
            }
          }}
        />

        {isFetching && (
          <span>Carregando...</span>
        )}
    </Container>
    );
}

export default Home