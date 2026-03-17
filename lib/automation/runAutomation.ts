import { fetchDevpost } from './sources/devpost';
import { fetchCoursera } from './sources/coursera';
import { fetchUnstop } from './sources/unstop';
import { fetchMyScheme } from './sources/myscheme';

export async function runAutomation() {
  console.log('=== Starting Full Automation Run ===');
  
  try {
    const results = await Promise.allSettled([
      fetchDevpost(),
      fetchCoursera(),
      fetchUnstop(),
      fetchMyScheme()
    ]);

    let totalInserted = 0;
    const details: any[] = [];

    results.forEach((result, index) => {
      const sources = ['Devpost', 'Coursera', 'Unstop', 'MyScheme'];
      if (result.status === 'fulfilled') {
        totalInserted += result.value;
        details.push({ source: sources[index], status: 'success', inserted: result.value });
      } else {
        console.error(`[Error] Source ${sources[index]} failed:`, result.reason);
        details.push({ source: sources[index], status: 'error', error: String(result.reason) });
      }
    });

    console.log(`=== Automation Run Complete. Total Inserted: ${totalInserted} ===`);
    
    return {
      success: true,
      totalInserted,
      details
    };
  } catch (error) {
    console.error('=== Automation Run Failed ===', error);
    return {
      success: false,
      error: String(error)
    };
  }
}
