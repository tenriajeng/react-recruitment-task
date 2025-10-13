import AppProviders from '@/providers/AppProviders';
import AppRouter from '@/router/AppRouter';
import Layout from '@/components/Layout';

function App() {
    return (
        <AppProviders>
            <Layout>
                <AppRouter />
            </Layout>
        </AppProviders>
    );
}

export default App;
