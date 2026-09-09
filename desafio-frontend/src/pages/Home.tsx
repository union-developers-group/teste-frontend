import Container from '../layout/Container';
import styles from './Home.module.scss';
import Search from '../layout/Search';
import Table from '../layout/Table';
import { useQuery, keepPreviousData  } from '@tanstack/react-query';
import axios from 'axios';
import { useState, useDeferredValue } from 'react';
import Pagination from '../layout/Pagination';
import { useMemo } from 'react';
import { motion } from "motion/react";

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

function Home() { 
  
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState(''); 
  const [loading, setLoading] = useState(true);  

  async function fetchUsers(page: number, searchQuery?: string): Promise<User[]> {
   setLoading(true);  
    try {
      const response = await axios.get<ApiResponse>(
        `https://randomuser.me/api/?results=10&nat=us&page=${page}&search=${searchQuery || ''}&seed=meuapp123`
      );
          
      return (response.data.results || []).map((apiUser, index) => ({
        id: apiUser.login?.uuid || `user-${index}`,
        firstName: apiUser.name?.first || '',
        lastName: apiUser.name?.last || '',
        title: apiUser.name?.title || '',
        date: apiUser.dob?.date ? new Date(apiUser.dob.date).toLocaleDateString('pt-BR') : '', 
        age: apiUser.dob?.age || 0
      }));
    } catch (error) {
      console.error("Erro na busca de usuários:", error);
      return []; // Retorna array vazio em vez de estourar erro não tratado
    } finally{
      setLoading(false);  
    }
}

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setSearchQuery(e.target.value);
    setPage(1); 
  } 

  const deferredSearch = useDeferredValue(searchQuery);

  const { data: users = [], isPlaceholderData} = useQuery<User[]>({
    queryKey: ['usersList', page, deferredSearch],
    queryFn: () => fetchUsers(page, deferredSearch),
    placeholderData: keepPreviousData,
  });

  const filteredUsers = useMemo(() => {
    const term = deferredSearch.trim().toLowerCase();
    if (!term) return users;

    return users.filter((user) =>
      user.firstName.toLowerCase().includes(term) ||
      user.lastName.toLowerCase().includes(term) ||
      String(user.age).includes(term)
    );
  }, [users, deferredSearch]);

  const isStale = searchQuery !== deferredSearch;
  
  
  return (
    <Container>     
      {loading && <motion.div
          style={{
            position: 'relative',
            top: '400px',
            width: 40,
            height: 40,
            border: '4px solid #ccc',
            borderTop: '4px solid #811ac0',
            borderRadius: '50%',
            alignItems: 'center'
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
        /> }  
      <div className={styles.titleContainer}>        
        <h1 className={styles.title}>Find People</h1>        
      </div>     
      <div className={styles.searchContainer}>
         <Search value={searchQuery} onChange={handleChange} />           
      </div>        
      <div className={styles.tableContainer} style={{ opacity: isStale ? 0.6 : 1 }}>               
        {filteredUsers.length > 0 ? (<Table users={filteredUsers} />) 
        :  (<>          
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
      
    </Container>
    
    );
}


export default Home