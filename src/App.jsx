import responseInterceptors from "apis/axios";
import { QueryClient, QueryClientProvider } from "react-query";

import MovieList from "./Components/MovieList";

const queryClient = new QueryClient();

responseInterceptors();
const App = () => (
  <QueryClientProvider client={queryClient}>
    <MovieList />
  </QueryClientProvider>
);
export default App;
