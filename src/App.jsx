import React, { useState } from "react";
import { moviesData } from "./Data";
import NavBar from "./components/NavBar";
import MovieList from "./components/MovieList";
import AddMovie from "./components/AddMovie";
import FilterMovies from "./components/FilterMovies";

const App = () => {
  const [movies, setMovies] = useState(moviesData);

  const [filterTitle, setFilterTitle] = useState("");
  const [filterRate, setFilterRate] = useState(0);

  // add movie function
  const add = (newMovie) => {
    setMovies([newMovie, ...movies]);
  };

  // reset filter function
  const resetFilter = () => {
    setFilterTitle("")
    setFilterRate(0)
  }
  return (
    <div>
      <NavBar />
      <AddMovie add={add} />
      <FilterMovies
        filterTitle={filterTitle}
        setFilterTitle={setFilterTitle}
        filterRate={filterRate}
        setFilterRate={setFilterRate}
        resetFilter={resetFilter}
      />
      <MovieList
        filterTitle={filterTitle}
        filterRate={filterRate}
        movies={movies}
      />
    </div>
  );
};

export default App;
