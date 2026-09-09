import { useState } from "react";
import Container from "../layout/Container";
import HeaderProfile from "../layout/HeaderProfile";
import InfoProfile from "../layout/InfoProfile";
import LocationInfoProfile from "../layout/LocationInfoProfile";
import LoginInfoProfile from "../layout/LoginInfoProfile";
import NavigationMenu from "../layout/NavigationMenu";
import styles from './ProfileDetails.module.scss'
import axios from 'axios';
import { useQuery } from "@tanstack/react-query";
import { useParams } from 'react-router-dom';
import { useMemo } from 'react';

// Definindo a interface para o tipo de usuário retornado pela API do randomuser.me
interface ApiUser {
  login: { 
    uuid: string,
    username: string,
    password: string 
  };
  name: {
    title: string;
    first: string;
    last: string;
  };
  dob: {
    date: string;
    age: number;
  };
  picture: {    
    medium: string;
    thumbnail: string;
  };
  location: {
    city: string;
    state: string;
    country: string;
  }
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
    city: string;
    state: string;
    country: string;
    username: string;
    password: string;     
    medium: string;
    thumbnail: string;
 }

 async function fetchUsers(page: number): Promise<User[]> {
  try {
    const response = await axios.get<ApiResponse>(
      `https://randomuser.me/api/?results=10&nat=us&page=${page}&seed=meuapp123`
    );

    console.log(response)    
        
    return (response.data.results || []).map((apiUser, index) => ({
    id: apiUser.login?.uuid || `user-${index}`,
    firstName: apiUser.name?.first || '',
    lastName: apiUser.name?.last || '',
    title: apiUser.name?.title || '',
    date: apiUser.dob?.date ? new Date(apiUser.dob.date).toLocaleDateString('pt-BR') : '',
    age: apiUser.dob?.age || 0,
    city: apiUser.location?.city || '',
    state: apiUser.location?.state || '',
    country: apiUser.location?.country || '',
    username: apiUser.login?.username || '',
    password: apiUser.login?.password || '',
    medium: apiUser.picture?.medium || '',
    thumbnail: apiUser.picture?.thumbnail || ''
  }));  
  } catch (error) {
    console.error("Erro na busca de usuários:", error);
    return []; // Retorna array vazio em vez de estourar erro não tratado
  }
    
}
function ProfileDetails() {
  //  const pages = {
  //   infoprofile: <InfoProfile/>,
  //   locationinfoprofile: <LocationInfoProfile/>,
  //   logininfoprofile: <LoginInfoProfile/> 
  //  }
    
    //atualizar estado do componente
    
    const [pageselected, handleChange] = useState(0);    
    const { id } = useParams<{ id: string }>();

    const { data: users = [] } = useQuery<User[]>({
    queryKey: ['usersList'],
    queryFn: () => fetchUsers(1), 
  });

    const selectedUser = useMemo(
    () => users.find((user) => user.id === id),
    [users, id]
  );

  if (!selectedUser) {
    console.log('selectedUser:', selectedUser)
    return <p>Usuário não encontrado.</p>;
  }
    
    return (      
      <Container>
       <a href="/"><button className={styles.buttonBack}>Back</button></a>
       <HeaderProfile headerprops={[{
         imageUrl: selectedUser.thumbnail,
         name: `${selectedUser.firstName} ${selectedUser.lastName}`,
         title: selectedUser.title,
       }]} />
       <div className={styles.line}></div>       
        <NavigationMenu updateTopic={handleChange}/> 
       {(() => {
         if(pageselected == 0){
            return <InfoProfile information={[{
              firstName: selectedUser.firstName,
              lastName: selectedUser.lastName,
              title: selectedUser.title,
              date: selectedUser.date,
              age: selectedUser.age
            }]}/>; 
          } else if(pageselected == 1){
            return <LocationInfoProfile location={[{
              city: selectedUser.city,
              state: selectedUser.state,
              country: selectedUser.country
            }]}/>;
          } else if(pageselected == 2){
            return <LoginInfoProfile login={[{
              username: selectedUser.username,
              password: selectedUser.password
            }]}/>
          }
       })()}                    
      </Container>
    );
}

export default ProfileDetails