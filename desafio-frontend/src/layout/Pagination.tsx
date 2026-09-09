import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from './Pagination.module.scss';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  const pages: number[] = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
  
  // Funções para lidar com a navegação entre páginas
  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <div className={styles.pagination}>
      {/* Anterior */}
      <button
        className={`${styles.paginationButton} ${styles.navigation}`}
        onClick={handlePrevious}
        disabled={currentPage === 1}
      >
        <ChevronLeft size={10} />
      </button>

      {/* Páginas */}
      {pages.map((page) => (
        <button
          key={page}
          className={`${styles.paginationButton} ${
            currentPage === page ? styles.active : ''
          }`}
          onClick={() => onPageChange(page)}
        >
          {page}
        </button>
      ))}

      {/* Próximo */}
      <button
        className={`${styles.paginationButton} ${styles.navigation}`}
        onClick={handleNext}
        disabled={currentPage === totalPages}
      >
        <ChevronRight size={10} />
      </button>
    </div>
  );

}  

export default Pagination;