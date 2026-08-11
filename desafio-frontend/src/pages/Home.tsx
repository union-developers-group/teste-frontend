import Container from '../layout/Container';
import styles from './Home.module.scss';
import Search from '../layout/Search';
import Table from '../layout/Table';
import { useState, useEffect } from "react"
import axios from 'axios';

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

  // Definindo o estado para armazenar os usuários
  const [users, setUsers] = useState<User[]>([]);  

  useEffect(() => {
    // Função assíncrona para buscar os usuários da API
     async function fetchUsers(){
      try{
          //buscando informações da API
          const response = await axios.get<ApiResponse>('https://randomuser.me/api/?results=8&nat=us');
          
          const formattedUsers: User[] = response.data.results.map((apiUser) => ({
            id: apiUser.login.uuid,
            firstName: apiUser.name.first,
            lastName: apiUser.name.last,
            title: apiUser.name.title,
            date: new Date(apiUser.dob.date).toLocaleDateString('pt-BR'), 
            age: apiUser.dob.age
        }));
          setUsers(formattedUsers);
      } catch (error) {
          console.error('Erro ao buscar usuários:', error);
      }
     } 
       fetchUsers();
    }, []);     

    return (
    <Container>
      <div className={styles.titleContainer}>
        <h1 className={styles.title}>Find People</h1>  
      </div>       
      <div className={styles.searchContainer}>
        <Search />
      </div>     
      <div className={styles.tableContainer}>
        {users.length > 0 && <Table users={users} />}
      </div>     
    </Container>
    );
}

export default Home