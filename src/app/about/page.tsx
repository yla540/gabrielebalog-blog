export const metadata = {
  title: 'Chi Sono - Gabriele Balog',
  description: 'Esperto in educazione digitale e metodologie innovative per contrastare il brain rot. Ricercatore, consulente e formatore.',
}

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4 font-serif">
          Chi Sono
        </h1>
        <p className="text-xl text-gray-600">
          Esperto in educazione digitale e metodologie innovative
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-8">
        <div className="prose prose-lg max-w-none">
          <h2>Il Mio Approccio</h2>
          <p>
            Mi occupo di ricerca applicata nel campo dell'educazione digitale, 
            con focus specifico sul fenomeno che ho definito <strong>"Brain Rot Digitale"</strong> - 
            il deterioramento delle capacità cognitive superiori causato dall'esposizione 
            prolungata a contenuti digitali ad alta stimolazione e basso valore informativo.
          </p>

          <h2>Cosa Faccio</h2>
          <ul>
            <li><strong>Ricerca Osservativa:</strong> Documentazione sistematica di pattern comportamentali emergenti in contesti educativi</li>
            <li><strong>Sviluppo di Metodologie:</strong> Creazione di protocolli diagnostici e di intervento scientificamente fondati</li>
            <li><strong>Formazione:</strong> Training per educatori, genitori e professionisti dell'educazione</li>
            <li><strong>Consulenza:</strong> Supporto strategico per istituzioni educative e famiglie</li>
          </ul>

          <h2>Il Progetto gabrielebalog.com</h2>
          <p>
            Questo blog rappresenta un hub per la condivisione di:
          </p>
          <ul>
            <li>Osservazioni cliniche documentate</li>
            <li>Metodologie validate sul campo</li>
            <li>Strumenti pratici per educatori</li>
            <li>Protocolli di intervento efficaci</li>
          </ul>

          <h2>Collaborazioni</h2>
          <p>
            Collaboro con istituzioni educative, centri di ricerca e professionisti 
            dell'educazione per ampliare la base dati delle osservazioni e validare 
            l'efficacia dei protocolli sviluppati.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-primary-50 border border-primary-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-primary-900 mb-3">
            Per Educatori
          </h3>
          <p className="text-primary-800 mb-4">
            Offro formazione specifica su identificazione precoce del brain rot 
            e implementazione di contromisure in contesti educativi.
          </p>
          <a 
            href="mailto:formazione@gabrielebalog.com" 
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            Richiedi Formazione →
          </a>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-green-900 mb-3">
            Per Genitori
          </h3>
          <p className="text-green-800 mb-4">
            Consulenze personalizzate per famiglie che vogliono implementare 
            strategie preventive efficaci nel proprio contesto domestico.
          </p>
          <a 
            href="mailto:genitori@gabrielebalog.com" 
            className="text-green-600 hover:text-green-700 font-medium"
          >
            Prenota Consulenza →
          </a>
        </div>
      </div>

      <div className="mt-12 bg-gray-900 text-white rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold mb-4 font-serif">
          Contatti
        </h2>
        <p className="text-gray-300 mb-6">
          Per collaborazioni, consulenze o maggiori informazioni sui miei servizi
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="mailto:gabriele@gabrielebalog.com" 
            className="bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Email Principale
          </a>
          <a 
            href="https://linkedin.com/in/gabrielebalog" 
            className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  )
}