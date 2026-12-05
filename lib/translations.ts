export type Language = 'es' | 'en' | 'fr' | 'pt' | 'de' | 'it';

export const LOCALE_MAP: Record<Language, string> = {
  es: 'es-ES',
  en: 'en-US',
  fr: 'fr-FR',
  pt: 'pt-PT',
  de: 'de-DE',
  it: 'it-IT',
};

export interface TranslationDict {
  nav: {
    appTitle: string;
    income: string;
    expenses: string;
    summary: string;
    settings: string;
  };
  list: {
    incomeTitle: string;
    expenseTitle: string;
    totalAccumulated: string;
    totalFiltered: string;
    addBtn: string;
    searchPlaceholder: string;
    dateFilterLabel: string;
    singleDay: string;
    dateRange: string;
    dateFrom: string;
    dateTo: string;
    clearDates: string;
    allSources: string;
    emptyIncomeTitle: string;
    emptyIncomeDesc: string;
    emptyExpenseTitle: string;
    emptyExpenseDesc: string;
    emptyFilterTitle: string;
    emptyFilterDesc: string;
    recordsCount: string;
  };
  modal: {
    addIncomeTitle: string;
    addExpenseTitle: string;
    editIncomeTitle: string;
    editExpenseTitle: string;
    amountLabel: string;
    sourceLabel: string;
    selectTagPlaceholder: string;
    createNewTag: string;
    newTagPlaceholder: string;
    addTagBtn: string;
    noSavedTags: string;
    deleteTagAria: string;
    sourceIncomePlaceholder: string;
    sourceExpensePlaceholder: string;
    quickSuggestions: string;
    dateLabel: string;
    descriptionLabel: string;
    descriptionPlaceholder: string;
    deleteBtn: string;
    confirmDelete: string;
    cancelBtn: string;
    saveBtn: string;
    createBtn: string;
    invalidAmount: string;
    invalidSource: string;
  };
  summary: {
    day: string;
    week: string;
    month: string;
    year: string;
    netBalanceTitle: string;
    highestExpense: string;
    highestIncome: string;
    noRecords: string;
    incomeRow: string;
    expenseRow: string;
    balanceRow: string;
    totalLabel: string;
    prevMonthAria: string;
    nextMonthAria: string;
    sourcesBreakdown: string;
    noMovementsMonth: string;
    monthsFull: string[];
    monthsShort: string[];
    weekPrefix: string;
    expensesTooltip: string;
    incomesTooltip: string;
    netTooltip: string;
  };
  settings: {
    title: string;
    subtitle: string;
    dataSync: string;
    dataSyncDesc: string;
    exportJson: string;
    importJson: string;
    personalization: string;
    darkMode: string;
    language: string;
    supportTitle: string;
    supportDesc: string;
    donateBtn: string;
    successExport: string;
    errorExport: string;
    successImport: string;
    errorImport: string;
    emergencyBtn: string;
    emergencyLastDate: string;
    emergencyUnavailable: string;
    emergencyModalTitle: string;
    emergencyWhatIsTitle: string;
    emergencyWhatIsDesc: string;
    emergencyWarningDesc: string;
    emergencyCancel: string;
    emergencyRestore: string;
    emergencyRestoredSuccess: string;
    emergencyRestoreError: string;
  };
}

export const translations: Record<Language, TranslationDict> = {
  es: {
    nav: {
      appTitle: 'Tally',
      income: 'Ingresos',
      expenses: 'Gastos',
      summary: 'Resumen',
      settings: 'Ajustes',
    },
    list: {
      incomeTitle: 'Ingresos',
      expenseTitle: 'Gastos',
      totalAccumulated: 'Total acumulado',
      totalFiltered: 'Total filtrado',
      addBtn: 'Añadir',
      searchPlaceholder: 'Filtrar por fuente o nota...',
      dateFilterLabel: 'Filtrar por fecha',
      singleDay: 'Un día',
      dateRange: 'Periodo',
      dateFrom: 'Desde',
      dateTo: 'Hasta',
      clearDates: 'Limpiar fechas',
      allSources: 'Todas',
      emptyIncomeTitle: 'Sin ingresos registrados',
      emptyIncomeDesc: 'Pulsa "+ Añadir" para registrar tu primer ingreso.',
      emptyExpenseTitle: 'Sin gastos registrados',
      emptyExpenseDesc: 'Pulsa "+ Añadir" para registrar tu primer gasto.',
      emptyFilterTitle: 'Sin resultados',
      emptyFilterDesc: 'No hay movimientos que coincidan con el filtro.',
      recordsCount: 'movimientos',
    },
    modal: {
      addIncomeTitle: 'Nuevo Ingreso',
      addExpenseTitle: 'Nuevo Gasto',
      editIncomeTitle: 'Editar Ingreso',
      editExpenseTitle: 'Editar Gasto',
      amountLabel: 'Importe (€)',
      sourceLabel: 'Etiqueta / Fuente',
      selectTagPlaceholder: 'Selecciona o crea una etiqueta...',
      createNewTag: '+ Crear nueva etiqueta...',
      newTagPlaceholder: 'Nombre de la etiqueta...',
      addTagBtn: 'Añadir',
      noSavedTags: 'No hay etiquetas guardadas',
      deleteTagAria: 'Eliminar etiqueta',
      sourceIncomePlaceholder: 'Ej: Nómina, Bizum, Venta...',
      sourceExpensePlaceholder: 'Ej: Mercadona, Judo, Prime...',
      quickSuggestions: 'Usadas anteriormente',
      dateLabel: 'Fecha',
      descriptionLabel: 'Descripción (opcional)',
      descriptionPlaceholder: 'Añade notas o detalles de este movimiento...',
      deleteBtn: 'Eliminar',
      confirmDelete: '¿Confirmar eliminación?',
      cancelBtn: 'Cancelar',
      saveBtn: 'Guardar cambios',
      createBtn: 'Guardar movimiento',
      invalidAmount: 'Introduce un importe válido mayor que 0.',
      invalidSource: 'Indica una etiqueta o fuente.',
    },
    summary: {
      day: 'Día',
      week: 'Semana',
      month: 'Mes',
      year: 'Año',
      netBalanceTitle: 'Ahorro / Balance Total',
      highestExpense: 'Mayor gasto registrado',
      highestIncome: 'Mayor ingreso registrado',
      noRecords: 'Sin registros',
      incomeRow: 'Ingresos',
      expenseRow: 'Gastos',
      balanceRow: 'Ahorro',
      totalLabel: 'Total',
      prevMonthAria: 'Mes anterior',
      nextMonthAria: 'Mes siguiente',
      sourcesBreakdown: 'Por fuente',
      noMovementsMonth: 'Sin movimientos',
      monthsFull: [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
      ],
      monthsShort: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
      weekPrefix: 'Sem',
      expensesTooltip: 'Gastos',
      incomesTooltip: 'Ingresos',
      netTooltip: 'Neto',
    },
    settings: {
      title: 'Ajustes',
      subtitle: 'Gestiona tus preferencias y copias de seguridad de Tally.',
      dataSync: 'Datos y copia de seguridad',
      dataSyncDesc: 'Tus finanzas se guardan localmente en este dispositivo. Exporta un archivo JSON para respaldar o transferir tus datos.',
      exportJson: 'Exportar JSON',
      importJson: 'Importar JSON',
      personalization: 'Personalización',
      darkMode: 'Modo oscuro',
      language: 'Idioma de la aplicación',
      supportTitle: 'Apoya este proyecto',
      supportDesc: 'Tally es privada, gratuita y local-first. Si te resulta útil, puedes invitarme a un café para apoyar futuras mejoras.',
      donateBtn: 'Hacer una donación',
      successExport: 'Copia de seguridad exportada correctamente.',
      errorExport: 'Error al exportar los datos.',
      successImport: 'Datos importados correctamente.',
      errorImport: 'Error al importar. Comprueba que el archivo JSON es válido.',
      emergencyBtn: 'Recuperar backup de emergencia',
      emergencyLastDate: 'Última copia mensual:',
      emergencyUnavailable: 'Aún no hay ningún backup de emergencia disponible.',
      emergencyModalTitle: 'Restaurar backup de emergencia',
      emergencyWhatIsTitle: '¿Qué es el backup de emergencia?',
      emergencyWhatIsDesc: 'Es una copia de seguridad interna que Tally genera automáticamente el día 1 de cada mes (sobrescribiendo la anterior) para proteger tus finanzas ante borrados accidentales o fallos.',
      emergencyWarningDesc: 'Al restaurar la copia del {date}, se reemplazarán todos tus movimientos y etiquetas actuales por los guardados en ese backup mensual.',
      emergencyCancel: 'Cancelar',
      emergencyRestore: 'Restaurar backup',
      emergencyRestoredSuccess: 'Backup de emergencia restaurado correctamente.',
      emergencyRestoreError: 'No se pudo restaurar el backup de emergencia.',
    },
  },
  en: {
    nav: {
      appTitle: 'Tally',
      income: 'Income',
      expenses: 'Expenses',
      summary: 'Summary',
      settings: 'Settings',
    },
    list: {
      incomeTitle: 'Income',
      expenseTitle: 'Expenses',
      totalAccumulated: 'Total accumulated',
      totalFiltered: 'Total filtered',
      addBtn: 'Add',
      searchPlaceholder: 'Filter by source or note...',
      dateFilterLabel: 'Filter by date',
      singleDay: 'Single day',
      dateRange: 'Period',
      dateFrom: 'From',
      dateTo: 'To',
      clearDates: 'Clear dates',
      allSources: 'All',
      emptyIncomeTitle: 'No income recorded',
      emptyIncomeDesc: 'Tap "+ Add" to log your first income.',
      emptyExpenseTitle: 'No expenses recorded',
      emptyExpenseDesc: 'Tap "+ Add" to log your first expense.',
      emptyFilterTitle: 'No matches',
      emptyFilterDesc: 'No transactions match your current filter.',
      recordsCount: 'entries',
    },
    modal: {
      addIncomeTitle: 'New Income',
      addExpenseTitle: 'New Expense',
      editIncomeTitle: 'Edit Income',
      editExpenseTitle: 'Edit Expense',
      amountLabel: 'Amount (€)',
      sourceLabel: 'Tag / Source',
      selectTagPlaceholder: 'Select or create a tag...',
      createNewTag: '+ Create new tag...',
      newTagPlaceholder: 'Tag name...',
      addTagBtn: 'Add',
      noSavedTags: 'No saved tags yet',
      deleteTagAria: 'Delete tag',
      sourceIncomePlaceholder: 'E.g.: Salary, Freelance, Sale...',
      sourceExpensePlaceholder: 'E.g.: Groceries, Gym, Prime...',
      quickSuggestions: 'Previously used',
      dateLabel: 'Date',
      descriptionLabel: 'Description (optional)',
      descriptionPlaceholder: 'Add notes or details for this entry...',
      deleteBtn: 'Delete',
      confirmDelete: 'Confirm delete?',
      cancelBtn: 'Cancel',
      saveBtn: 'Save changes',
      createBtn: 'Save entry',
      invalidAmount: 'Enter a valid amount greater than 0.',
      invalidSource: 'Please enter a tag or source.',
    },
    summary: {
      day: 'Day',
      week: 'Week',
      month: 'Month',
      year: 'Year',
      netBalanceTitle: 'Net Savings / Balance',
      highestExpense: 'Highest expense',
      highestIncome: 'Highest income',
      noRecords: 'No records',
      incomeRow: 'Income',
      expenseRow: 'Expenses',
      balanceRow: 'Savings',
      totalLabel: 'Total',
      prevMonthAria: 'Previous month',
      nextMonthAria: 'Next month',
      sourcesBreakdown: 'By source',
      noMovementsMonth: 'No activity',
      monthsFull: [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December',
      ],
      monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      weekPrefix: 'Wk',
      expensesTooltip: 'Expenses',
      incomesTooltip: 'Income',
      netTooltip: 'Net',
    },
    settings: {
      title: 'Settings',
      subtitle: 'Manage your preferences and Tally backups.',
      dataSync: 'Data & Backup',
      dataSyncDesc: 'Your finances stay locally on this device. Export a JSON file to back up or transfer your records.',
      exportJson: 'Export JSON',
      importJson: 'Import JSON',
      personalization: 'Personalization',
      darkMode: 'Dark mode',
      language: 'App language',
      supportTitle: 'Support this project',
      supportDesc: 'Tally is private, free, and local-first. If you find it helpful, you can buy me a coffee to support future updates.',
      donateBtn: 'Make a donation',
      successExport: 'Backup exported successfully.',
      errorExport: 'Error exporting data.',
      successImport: 'Data imported successfully.',
      errorImport: 'Import failed. Make sure the JSON file is valid.',
      emergencyBtn: 'Recover emergency backup',
      emergencyLastDate: 'Latest monthly backup:',
      emergencyUnavailable: 'No emergency backup available yet.',
      emergencyModalTitle: 'Restore emergency backup',
      emergencyWhatIsTitle: 'What is the emergency backup?',
      emergencyWhatIsDesc: 'It is an internal safety copy that Tally automatically creates on the 1st of every month (overwriting the previous one) to protect your finances against accidental deletions or failures.',
      emergencyWarningDesc: 'Restoring the backup from {date} will replace all your current transactions and tags with those stored in that monthly backup.',
      emergencyCancel: 'Cancel',
      emergencyRestore: 'Restore backup',
      emergencyRestoredSuccess: 'Emergency backup restored successfully.',
      emergencyRestoreError: 'Could not restore the emergency backup.',
    },
  },
  fr: {
    nav: {
      appTitle: 'Tally',
      income: 'Revenus',
      expenses: 'Dépenses',
      summary: 'Résumé',
      settings: 'Paramètres',
    },
    list: {
      incomeTitle: 'Revenus',
      expenseTitle: 'Dépenses',
      totalAccumulated: 'Total cumulé',
      totalFiltered: 'Total filtré',
      addBtn: 'Ajouter',
      searchPlaceholder: 'Filtrer par source ou note...',
      dateFilterLabel: 'Filtrer par date',
      singleDay: 'Un jour',
      dateRange: 'Période',
      dateFrom: 'Du',
      dateTo: 'Au',
      clearDates: 'Effacer les dates',
      allSources: 'Toutes',
      emptyIncomeTitle: 'Aucun revenu enregistré',
      emptyIncomeDesc: 'Appuyez sur « + Ajouter » pour enregistrer votre premier revenu.',
      emptyExpenseTitle: 'Aucune dépense enregistrée',
      emptyExpenseDesc: 'Appuyez sur « + Ajouter » pour enregistrer votre première dépense.',
      emptyFilterTitle: 'Aucun résultat',
      emptyFilterDesc: 'Aucun mouvement ne correspond au filtre.',
      recordsCount: 'mouvements',
    },
    modal: {
      addIncomeTitle: 'Nouveau Revenu',
      addExpenseTitle: 'Nouvelle Dépense',
      editIncomeTitle: 'Modifier le Revenu',
      editExpenseTitle: 'Modifier la Dépense',
      amountLabel: 'Montant (€)',
      sourceLabel: 'Libellé / Source',
      selectTagPlaceholder: 'Sélectionner ou créer une étiquette...',
      createNewTag: '+ Créer une étiquette...',
      newTagPlaceholder: 'Nom de l’étiquette...',
      addTagBtn: 'Ajouter',
      noSavedTags: 'Aucune étiquette enregistrée',
      deleteTagAria: 'Supprimer l’étiquette',
      sourceIncomePlaceholder: 'Ex : Salaire, Virement, Vente...',
      sourceExpensePlaceholder: 'Ex : Courses, Sport, Prime...',
      quickSuggestions: 'Utilisées précédemment',
      dateLabel: 'Date',
      descriptionLabel: 'Description (facultatif)',
      descriptionPlaceholder: 'Ajoutez des notes ou détails...',
      deleteBtn: 'Supprimer',
      confirmDelete: 'Confirmer ?',
      cancelBtn: 'Annuler',
      saveBtn: 'Enregistrer',
      createBtn: 'Ajouter',
      invalidAmount: 'Saisissez un montant valide supérieur à 0.',
      invalidSource: 'Indiquez un libellé ou une source.',
    },
    summary: {
      day: 'Jour',
      week: 'Semaine',
      month: 'Mois',
      year: 'Année',
      netBalanceTitle: 'Épargne / Solde Net',
      highestExpense: 'Plus grosse dépense',
      highestIncome: 'Plus gros revenu',
      noRecords: 'Aucun enregistrement',
      incomeRow: 'Revenus',
      expenseRow: 'Dépenses',
      balanceRow: 'Épargne',
      totalLabel: 'Total',
      prevMonthAria: 'Mois précédent',
      nextMonthAria: 'Mois suivant',
      sourcesBreakdown: 'Par source',
      noMovementsMonth: 'Aucune activité',
      monthsFull: [
        'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
        'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre',
      ],
      monthsShort: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'],
      weekPrefix: 'Sem',
      expensesTooltip: 'Dépenses',
      incomesTooltip: 'Revenus',
      netTooltip: 'Net',
    },
    settings: {
      title: 'Paramètres',
      subtitle: 'Gérez vos préférences et sauvegardes Tally.',
      dataSync: 'Données et sauvegarde',
      dataSyncDesc: 'Vos finances sont enregistrées localement sur cet appareil. Exportez un fichier JSON pour sauvegarder ou transférer vos données.',
      exportJson: 'Exporter JSON',
      importJson: 'Importer JSON',
      personalization: 'Personnalisation',
      darkMode: 'Mode sombre',
      language: 'Langue de l’application',
      supportTitle: 'Soutenir ce projet',
      supportDesc: 'Tally est privée, gratuite et local-first. Si elle vous est utile, vous pouvez m’offrir un café.',
      donateBtn: 'Faire un don',
      successExport: 'Sauvegarde exportée avec succès.',
      errorExport: 'Erreur lors de l’exportation.',
      successImport: 'Données importées avec succès.',
      errorImport: 'Échec de l’importation. Vérifiez le fichier JSON.',
      emergencyBtn: 'Récupérer la sauvegarde d’urgence',
      emergencyLastDate: 'Dernière copie mensuelle :',
      emergencyUnavailable: 'Aucune sauvegarde d’urgence disponible pour le moment.',
      emergencyModalTitle: 'Restaurer la sauvegarde d’urgence',
      emergencyWhatIsTitle: 'Qu’est-ce que la sauvegarde d’urgence ?',
      emergencyWhatIsDesc: 'Il s’agit d’une copie interne générée automatiquement par Tally le 1er de chaque mois (en remplaçant la précédente) pour protéger vos données contre les suppressions accidentelles ou pannes.',
      emergencyWarningDesc: 'En restaurant la sauvegarde du {date}, toutes vos opérations et étiquettes actuelles seront remplacées par celles de cette copie mensuelle.',
      emergencyCancel: 'Annuler',
      emergencyRestore: 'Restaurer la sauvegarde',
      emergencyRestoredSuccess: 'Sauvegarde d’urgence restaurée avec succès.',
      emergencyRestoreError: 'Impossible de restaurer la sauvegarde d’urgence.',
    },
  },
  pt: {
    nav: {
      appTitle: 'Tally',
      income: 'Receitas',
      expenses: 'Despesas',
      summary: 'Resumo',
      settings: 'Ajustes',
    },
    list: {
      incomeTitle: 'Receitas',
      expenseTitle: 'Despesas',
      totalAccumulated: 'Total acumulado',
      totalFiltered: 'Total filtrado',
      addBtn: 'Adicionar',
      searchPlaceholder: 'Filtrar por fonte ou nota...',
      dateFilterLabel: 'Filtrar por data',
      singleDay: 'Um dia',
      dateRange: 'Período',
      dateFrom: 'De',
      dateTo: 'Até',
      clearDates: 'Limpar datas',
      allSources: 'Todas',
      emptyIncomeTitle: 'Sem receitas registradas',
      emptyIncomeDesc: 'Toque em "+ Adicionar" para registrar sua primeira receita.',
      emptyExpenseTitle: 'Sem despesas registradas',
      emptyExpenseDesc: 'Toque em "+ Adicionar" para registrar sua primeira despesa.',
      emptyFilterTitle: 'Sem resultados',
      emptyFilterDesc: 'Nenhum movimento corresponde ao filtro.',
      recordsCount: 'movimentos',
    },
    modal: {
      addIncomeTitle: 'Nova Receita',
      addExpenseTitle: 'Nova Despesa',
      editIncomeTitle: 'Editar Receita',
      editExpenseTitle: 'Editar Despesa',
      amountLabel: 'Valor (€)',
      sourceLabel: 'Etiqueta / Fonte',
      selectTagPlaceholder: 'Selecione ou crie uma etiqueta...',
      createNewTag: '+ Criar nova etiqueta...',
      newTagPlaceholder: 'Nome da etiqueta...',
      addTagBtn: 'Adicionar',
      noSavedTags: 'Sem etiquetas salvas',
      deleteTagAria: 'Excluir etiqueta',
      sourceIncomePlaceholder: 'Ex: Salário, MB Way, Venda...',
      sourceExpensePlaceholder: 'Ex: Supermercado, Ginásio, Prime...',
      quickSuggestions: 'Usadas anteriormente',
      dateLabel: 'Data',
      descriptionLabel: 'Descrição (opcional)',
      descriptionPlaceholder: 'Adicione notas ou detalhes...',
      deleteBtn: 'Excluir',
      confirmDelete: 'Confirmar exclusão?',
      cancelBtn: 'Cancelar',
      saveBtn: 'Salvar alterações',
      createBtn: 'Salvar movimento',
      invalidAmount: 'Informe um valor válido maior que 0.',
      invalidSource: 'Informe uma etiqueta ou fonte.',
    },
    summary: {
      day: 'Dia',
      week: 'Semana',
      month: 'Mês',
      year: 'Ano',
      netBalanceTitle: 'Poupança / Saldo Total',
      highestExpense: 'Maior despesa registrada',
      highestIncome: 'Maior receita registrada',
      noRecords: 'Sem registros',
      incomeRow: 'Receitas',
      expenseRow: 'Despesas',
      balanceRow: 'Poupança',
      totalLabel: 'Total',
      prevMonthAria: 'Mês anterior',
      nextMonthAria: 'Próximo mês',
      sourcesBreakdown: 'Por fonte',
      noMovementsMonth: 'Sem movimentos',
      monthsFull: [
        'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
        'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
      ],
      monthsShort: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
      weekPrefix: 'Sem',
      expensesTooltip: 'Despesas',
      incomesTooltip: 'Receitas',
      netTooltip: 'Líquido',
    },
    settings: {
      title: 'Ajustes',
      subtitle: 'Gerencie suas preferências e backups do Tally.',
      dataSync: 'Dados e backup',
      dataSyncDesc: 'Suas finanças ficam salvas localmente neste dispositivo. Exporte um arquivo JSON para backup ou transferência.',
      exportJson: 'Exportar JSON',
      importJson: 'Importar JSON',
      personalization: 'Personalização',
      darkMode: 'Modo escuro',
      language: 'Idioma do aplicativo',
      supportTitle: 'Apoie este projeto',
      supportDesc: 'Tally é privado, gratuito e local-first. Se for útil para você, considere apoiar o desenvolvimento.',
      donateBtn: 'Fazer uma doação',
      successExport: 'Backup exportado com sucesso.',
      errorExport: 'Erro ao exportar os dados.',
      successImport: 'Dados importados com sucesso.',
      errorImport: 'Erro ao importar. Verifique se o arquivo JSON é válido.',
      emergencyBtn: 'Recuperar backup de emergência',
      emergencyLastDate: 'Última cópia mensal:',
      emergencyUnavailable: 'Nenhum backup de emergência disponível ainda.',
      emergencyModalTitle: 'Restaurar backup de emergência',
      emergencyWhatIsTitle: 'O que é o backup de emergência?',
      emergencyWhatIsDesc: 'É uma cópia de segurança interna que o Tally gera automaticamente no dia 1 de cada mês (substituindo a anterior) para proteger seus dados contra exclusões acidentais ou falhas.',
      emergencyWarningDesc: 'Ao restaurar a cópia de {date}, todos os seus movimentos e etiquetas atuais serão substituídos pelos salvos nesse backup mensal.',
      emergencyCancel: 'Cancelar',
      emergencyRestore: 'Restaurar backup',
      emergencyRestoredSuccess: 'Backup de emergência restaurado com sucesso.',
      emergencyRestoreError: 'Não foi possível restaurar o backup de emergência.',
    },
  },
  de: {
    nav: {
      appTitle: 'Tally',
      income: 'Einnahmen',
      expenses: 'Ausgaben',
      summary: 'Übersicht',
      settings: 'Einstellungen',
    },
    list: {
      incomeTitle: 'Einnahmen',
      expenseTitle: 'Ausgaben',
      totalAccumulated: 'Gesamtsumme',
      totalFiltered: 'Gefilterte Summe',
      addBtn: 'Hinzufügen',
      searchPlaceholder: 'Nach Quelle oder Notiz filtern...',
      dateFilterLabel: 'Nach Datum filtern',
      singleDay: 'Ein Tag',
      dateRange: 'Zeitraum',
      dateFrom: 'Von',
      dateTo: 'Bis',
      clearDates: 'Daten löschen',
      allSources: 'Alle',
      emptyIncomeTitle: 'Keine Einnahmen erfasst',
      emptyIncomeDesc: 'Tippe auf „+ Hinzufügen“, um deine erste Einnahme zu erfassen.',
      emptyExpenseTitle: 'Keine Ausgaben erfasst',
      emptyExpenseDesc: 'Tippe auf „+ Hinzufügen“, um deine erste Ausgabe zu erfassen.',
      emptyFilterTitle: 'Keine Treffer',
      emptyFilterDesc: 'Keine Buchungen entsprechen dem Filter.',
      recordsCount: 'Einträge',
    },
    modal: {
      addIncomeTitle: 'Neue Einnahme',
      addExpenseTitle: 'Neue Ausgabe',
      editIncomeTitle: 'Einnahme bearbeiten',
      editExpenseTitle: 'Ausgabe bearbeiten',
      amountLabel: 'Betrag (€)',
      sourceLabel: 'Label / Quelle',
      selectTagPlaceholder: 'Label auswählen oder erstellen...',
      createNewTag: '+ Neues Label erstellen...',
      newTagPlaceholder: 'Name des Labels...',
      addTagBtn: 'Hinzufügen',
      noSavedTags: 'Noch keine Labels gespeichert',
      deleteTagAria: 'Label löschen',
      sourceIncomePlaceholder: 'Z. B.: Gehalt, Verkauf...',
      sourceExpensePlaceholder: 'Z. B.: Supermarkt, Sport, Prime...',
      quickSuggestions: 'Zuletzt verwendet',
      dateLabel: 'Datum',
      descriptionLabel: 'Beschreibung (optional)',
      descriptionPlaceholder: 'Notizen oder Details hinzufügen...',
      deleteBtn: 'Löschen',
      confirmDelete: 'Wirklich löschen?',
      cancelBtn: 'Abbrechen',
      saveBtn: 'Speichern',
      createBtn: 'Eintrag speichern',
      invalidAmount: 'Gib einen gültigen Betrag größer als 0 ein.',
      invalidSource: 'Bitte gib ein Label oder eine Quelle an.',
    },
    summary: {
      day: 'Tag',
      week: 'Woche',
      month: 'Monat',
      year: 'Jahr',
      netBalanceTitle: 'Ersparnis / Gesamtsaldo',
      highestExpense: 'Höchste Ausgabe',
      highestIncome: 'Höchste Einnahme',
      noRecords: 'Keine Einträge',
      incomeRow: 'Einnahmen',
      expenseRow: 'Ausgaben',
      balanceRow: 'Ersparnis',
      totalLabel: 'Gesamt',
      prevMonthAria: 'Vorheriger Monat',
      nextMonthAria: 'Nächster Monat',
      sourcesBreakdown: 'Nach Quelle',
      noMovementsMonth: 'Keine Buchungen',
      monthsFull: [
        'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
        'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember',
      ],
      monthsShort: ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
      weekPrefix: 'KW',
      expensesTooltip: 'Ausgaben',
      incomesTooltip: 'Einnahmen',
      netTooltip: 'Netto',
    },
    settings: {
      title: 'Einstellungen',
      subtitle: 'Verwalte deine Einstellungen und Tally-Backups.',
      dataSync: 'Daten & Backup',
      dataSyncDesc: 'Deine Finanzen werden lokal auf diesem Gerät gespeichert. Exportiere eine JSON-Datei zur Sicherung oder Übertragung.',
      exportJson: 'JSON exportieren',
      importJson: 'JSON importieren',
      personalization: 'Personalisierung',
      darkMode: 'Dunkelmodus',
      language: 'App-Sprache',
      supportTitle: 'Projekt unterstützen',
      supportDesc: 'Tally ist privat, kostenlos und local-first. Wenn dir die App hilft, kannst du mir gerne einen Kaffee spendieren.',
      donateBtn: 'Spenden',
      successExport: 'Backup erfolgreich exportiert.',
      errorExport: 'Fehler beim Exportieren.',
      successImport: 'Daten erfolgreich importiert.',
      errorImport: 'Import fehlgeschlagen. Prüfe die JSON-Datei.',
      emergencyBtn: 'Notfall-Backup wiederherstellen',
      emergencyLastDate: 'Letzte monatliche Sicherung:',
      emergencyUnavailable: 'Noch kein Notfall-Backup verfügbar.',
      emergencyModalTitle: 'Notfall-Backup wiederherstellen',
      emergencyWhatIsTitle: 'Was ist das Notfall-Backup?',
      emergencyWhatIsDesc: 'Es ist eine interne Sicherungskopie, die Tally automatisch am 1. jedes Monats erstellt (und dabei die vorherige überschreibt), um deine Finanzen vor versehentlichem Löschen oder Fehlern zu schützen.',
      emergencyWarningDesc: 'Durch das Wiederherstellen des Backups vom {date} werden alle aktuellen Buchungen und Labels durch die Daten dieses Monats-Backups ersetzt.',
      emergencyCancel: 'Abbrechen',
      emergencyRestore: 'Backup wiederherstellen',
      emergencyRestoredSuccess: 'Notfall-Backup erfolgreich wiederhergestellt.',
      emergencyRestoreError: 'Das Notfall-Backup konnte nicht wiederhergestellt werden.',
    },
  },
  it: {
    nav: {
      appTitle: 'Tally',
      income: 'Entrate',
      expenses: 'Spese',
      summary: 'Riepilogo',
      settings: 'Impostazioni',
    },
    list: {
      incomeTitle: 'Entrate',
      expenseTitle: 'Spese',
      totalAccumulated: 'Totale accumulato',
      totalFiltered: 'Totale filtrato',
      addBtn: 'Aggiungi',
      searchPlaceholder: 'Filtra per fonte o nota...',
      dateFilterLabel: 'Filtra per data',
      singleDay: 'Un giorno',
      dateRange: 'Periodo',
      dateFrom: 'Da',
      dateTo: 'A',
      clearDates: 'Cancella date',
      allSources: 'Tutte',
      emptyIncomeTitle: 'Nessuna entrata registrata',
      emptyIncomeDesc: 'Tocca "+ Aggiungi" per registrare la tua prima entrata.',
      emptyExpenseTitle: 'Nessuna spesa registrata',
      emptyExpenseDesc: 'Tocca "+ Aggiungi" per registrare la tua prima spesa.',
      emptyFilterTitle: 'Nessun risultato',
      emptyFilterDesc: 'Nessun movimento corrisponde al filtro.',
      recordsCount: 'movimenti',
    },
    modal: {
      addIncomeTitle: 'Nuova Entrata',
      addExpenseTitle: 'Nuova Spesa',
      editIncomeTitle: 'Modifica Entrata',
      editExpenseTitle: 'Modifica Spesa',
      amountLabel: 'Importo (€)',
      sourceLabel: 'Etichetta / Fonte',
      selectTagPlaceholder: 'Seleziona o crea un’etichetta...',
      createNewTag: '+ Crea nuova etichetta...',
      newTagPlaceholder: 'Nome dell’etichetta...',
      addTagBtn: 'Aggiungi',
      noSavedTags: 'Nessuna etichetta salvata',
      deleteTagAria: 'Elimina etichetta',
      sourceIncomePlaceholder: 'Es.: Stipendio, Bonifico, Vendita...',
      sourceExpensePlaceholder: 'Es.: Supermercato, Palestra, Prime...',
      quickSuggestions: 'Usate in precedenza',
      dateLabel: 'Data',
      descriptionLabel: 'Descrizione (opzionale)',
      descriptionPlaceholder: 'Aggiungi note o dettagli...',
      deleteBtn: 'Elimina',
      confirmDelete: 'Confermare eliminazione?',
      cancelBtn: 'Annulla',
      saveBtn: 'Salva modifiche',
      createBtn: 'Salva movimento',
      invalidAmount: 'Inserisci un importo valido maggiore di 0.',
      invalidSource: 'Inserisci un’etichetta o fonte.',
    },
    summary: {
      day: 'Giorno',
      week: 'Settimana',
      month: 'Mese',
      year: 'Anno',
      netBalanceTitle: 'Risparmio / Saldo Netto',
      highestExpense: 'Spesa più alta',
      highestIncome: 'Entrata più alta',
      noRecords: 'Nessun dato',
      incomeRow: 'Entrate',
      expenseRow: 'Spese',
      balanceRow: 'Risparmio',
      totalLabel: 'Totale',
      prevMonthAria: 'Mese precedente',
      nextMonthAria: 'Mese successivo',
      sourcesBreakdown: 'Per fonte',
      noMovementsMonth: 'Nessun movimento',
      monthsFull: [
        'Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno',
        'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre',
      ],
      monthsShort: ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'],
      weekPrefix: 'Sett',
      expensesTooltip: 'Spese',
      incomesTooltip: 'Entrate',
      netTooltip: 'Netto',
    },
    settings: {
      title: 'Impostazioni',
      subtitle: 'Gestisci preferenze e backup di Tally.',
      dataSync: 'Dati e backup',
      dataSyncDesc: 'Le tue finanze vengono salvate localmente su questo dispositivo. Esporta un file JSON per backup o trasferimento.',
      exportJson: 'Esporta JSON',
      importJson: 'Importa JSON',
      personalization: 'Personalizzazione',
      darkMode: 'Modalità scura',
      language: 'Lingua dell’app',
      supportTitle: 'Sostieni questo progetto',
      supportDesc: 'Tally è privata, gratuita e local-first. Se ti è utile, puoi offrirmi un caffè per sostenere gli aggiornamenti.',
      donateBtn: 'Fai una donazione',
      successExport: 'Backup esportato con successo.',
      errorExport: 'Errore durante l’esportazione.',
      successImport: 'Dati importati con successo.',
      errorImport: 'Importazione fallita. Verifica che il file JSON sia valido.',
      emergencyBtn: 'Ripristina backup di emergenza',
      emergencyLastDate: 'Ultima copia mensile:',
      emergencyUnavailable: 'Nessun backup di emergenza ancora disponibile.',
      emergencyModalTitle: 'Ripristina backup di emergenza',
      emergencyWhatIsTitle: 'Cos’è il backup di emergenza?',
      emergencyWhatIsDesc: 'È una copia di sicurezza interna che Tally genera automaticamente il 1° di ogni mese (sovrascrivendo la precedente) per proteggere i tuoi dati da cancellazioni accidentali o guasti.',
      emergencyWarningDesc: 'Ripristinando la copia del {date}, tutti i movimenti e le etichette attuali verranno sostituiti con quelli salvati in quel backup mensile.',
      emergencyCancel: 'Annulla',
      emergencyRestore: 'Ripristina backup',
      emergencyRestoredSuccess: 'Backup di emergenza ripristinato con successo.',
      emergencyRestoreError: 'Impossibile ripristinare il backup di emergenza.',
    },
  },
};
