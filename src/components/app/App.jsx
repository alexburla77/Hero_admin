import './app.scss';
// import HeroesListItem from '../heroesListItem/heroesListItem';
import HeroAddForm from '../heroAddForm/HeroAddForm';
import Spinner from '../spinner/Spinner';
import HeroesList from '../heroesList/HeroesList';
import HeroesFilters from '../heroesFilters/HeroesFilters';

function App() {

  return (
    <>
      <main className='app'>
        
        <div className="content">
          <HeroesList />
          <div className="content__interactive">
            <HeroAddForm />
            <HeroesFilters/>
          </div>
        </div>
      </main>
    </>
  )
}

export default App
