import Footer from "@/components/footer";

export function CatalogLoading() {
    return (
        <div className="min-h-screen">
            <main className="container mx-auto px-4 py-8">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-4" />
                    <p>Загрузка каталога...</p>
                </div>
            </main>
            <Footer />
        </div>
    );
} 
