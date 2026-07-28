import { useParams } from 'react-router-dom';
import { useUserById } from '../../hooks/useUsers';
import { UserProfile } from '../../components/UserProfile/UserProfile';

export function ProfilePage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isError } = useUserById(id || '');

  return (
    <UserProfile
      user={data?.results[0]}
      isLoading={isLoading}
      isError={isError}
    />
  );
}
