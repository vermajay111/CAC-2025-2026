import { Provider } from "react-redux";
import { store } from "./store";
import { router } from "./routes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";

const client = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={client}>
        <BrowserRouter>{router}
        </BrowserRouter>
      </QueryClientProvider>
    </Provider>
  );
}

export default App;
