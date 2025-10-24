const fs = require('fs/promises');

/** Load player data from a JSON file */
async function loadPlayers() {
  const data = await fs.readFile('./players.json', 'utf-8');
   /** return the player table */
  return JSON.parse(data);                                
}

/** Calculate win rate and average hours played per week */ 
function calculateWinRate(player) {
  if (!player || typeof player.matches !== 'number' || typeof player.wins !== 'number') { 
    throw new Error('Invalid player data');
  }

  /** return in percentage */
  return player.matches === 0 ? 0 : (player.wins / player.matches) * 100; 
}

// Calculate the average hours played per week
function calculateAverageHours(player, totalWeeks) {
  if (typeof totalWeeks !== 'number' || totalWeeks <= 0) throw new Error('Invalid number of weeks');
  /** average weekly return */
  return player.hoursPlayed / totalWeeks; 
}

/** Analyze player statistics */
async function analyzePlayerStats(totalWeeks = 12) {
  const players = await loadPlayers(); //Load player data

  /** return an array of objects with the calculated stats */
  return players.map(p => ({           
    id: p.id,
    name: p.name,
    winRate: calculateWinRate(p),
    avgHours: calculateAverageHours(p, totalWeeks)
  }));
}

/** Find the player with the best win rate */
async function findTopPlayer() {
  const stats = await analyzePlayerStats();
  /** return the player with the highest win rate */
  return stats.reduce((best, current) => current.winRate > best.winRate ? current : best); 
}

//Generate a global report
async function generateGlobalReport() {
    /** return player stats */
  const stats = await analyzePlayerStats();      
  /** return the sum of the win rates */
  const totalWinRate = stats.reduce((sum, p) => sum + p.winRate, 0);
  /**  return the sum of average hours played */
  const totalHours = stats.reduce((sum, p) => sum + p.avgHours, 0);
    /** return the most active player */
  const mostActive = stats.reduce((a, b) => (a.avgHours > b.avgHours ? a : b));
  /** return an object with the global statistics */
  return {                                           
    averageWinRate: totalWinRate / stats.length,
    averageHours: totalHours / stats.length,
    mostActivePlayer: mostActive.name
  };
}

/** Save the report to a JSON file */ 
async function saveReport(report) {
    /** formatting for better readability */
  const output = JSON.stringify(report, null, 2);  
  await fs.writeFile('./report.json', output, 'utf-8');
  /** return true if the write was successful */
  return true;                                     
}

/** Main entry point */  
async function main() {
    /** return player stats over 10 weeks */
  const stats = await analyzePlayerStats(10); 
/** return the best player   */
  const top = await findTopPlayer();       
       /** return a global report */                                          
  const report = await generateGlobalReport();  
/** return a full report */
  await saveReport({ stats, topPlayer: top, global: report });  

  console.log('📊 Rapport généré avec succès !');                                           
  console.log(`🏆 Joueur du mois : ${top.name} (${top.winRate.toFixed(1)}% de victoires)`); 
  console.log(`📈 Taux de victoire moyen : ${report.averageWinRate.toFixed(2)}%`);         
  console.log(`🕹️ Joueur le plus actif : ${report.mostActivePlayer}`);                        
}

main();