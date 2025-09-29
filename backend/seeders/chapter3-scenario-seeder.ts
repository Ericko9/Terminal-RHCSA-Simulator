import mongoose from 'mongoose';
import { ScenarioModel, UserModel } from '../src/models';
import dotenv from 'dotenv';

dotenv.config();

const chapter3Scenario = {
  id: 'file-management-chapter3',
  name: 'Manage Files from the Command Line — Chapter 3',
  description: 'Latihan membuat, memindah, menyalin, dan menghapus file/directories serta membuat hard link (diambil dari Chapter 3 PDF). Step SSH awal di-skip; simulasi berjalan pada terminal serverb.',
  mode: 'learning' as const,
  difficulty: 'beginner' as const,
  environmentType: 'standard-ssh' as const,
  multiTerminal: false,
  terminals: ['serverb'],
  timeLimit: 45,
  steps: [
    {
      stepNumber: 1,
      targetTerminal: 'serverb',
      interactionType: 'MULTI_INPUT' as const,
      instruction: 'Buat direktori project_plans di ~/Documents, lalu buat dua file kosong season1_project_plan.odf dan season2_project_plan.odf di dalamnya.',
      expectedInputs: [
        {
          input: 'mkdir -p ~/Documents/project_plans',
          response: 'Directory created successfully'
        },
        {
          input: 'touch ~/Documents/project_plans/{season1,season2}_project_plan.odf',
          response: 'Files created successfully'
        },
        {
          input: 'ls -lR Documents/',
          response: 'Documents/:\ntotal 0\ndrwxr-xr-x. 2 student student 70 Mar  7 03:50 project_plans\n\nDocuments/project_plans:\ntotal 0\n-rw-r--r--. 1 student student 0 Mar  7 03:50 season1_project_plan.odf\n-rw-r--r--. 1 student student 0 Mar  7 03:50 season2_project_plan.odf'
        }
      ],
      responses: {
        success: 'Direktori project_plans berisi season1_project_plan.odf dan season2_project_plan.odf (lihat output ls yang diberikan).',
        error: 'Pastikan menggunakan mkdir -p untuk membuat parent ~/Documents bila belum ada, lalu gunakan touch dengan brace expansion untuk membuat kedua file.',
        hint: 'mkdir -p ~/Documents/project_plans && touch ~/Documents/project_plans/{season1,season2}_project_plan.odf'
      }
    },
    {
      stepNumber: 2,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI' as const,
      instruction: 'Buat 12 file practice dengan nama tv_seasonX_episodeY.ogg di direktori home (2 season × 6 episode).',
      expectedInputs: [
        {
          input: 'touch tv_season{1..2}_episode{1..6}.ogg',
          response: 'ls tv*\n# contoh output:\ntv_season1_episode1.ogg  tv_season1_episode5.ogg  tv_season2_episode3.ogg\ntv_season1_episode2.ogg  tv_season1_episode6.ogg  tv_season2_episode4.ogg\ntv_season1_episode3.ogg  tv_season2_episode1.ogg  tv_season2_episode5.ogg\ntv_season1_episode4.ogg  tv_season2_episode2.ogg  tv_season2_episode6.ogg'
        }
      ],
      responses: {
        success: 'ls tv*\n# contoh output:\ntv_season1_episode1.ogg  tv_season1_episode5.ogg  tv_season2_episode3.ogg\ntv_season1_episode2.ogg  tv_season1_episode6.ogg  tv_season2_episode4.ogg\ntv_season1_episode3.ogg  tv_season2_episode1.ogg  tv_season2_episode5.ogg\ntv_season1_episode4.ogg  tv_season2_episode2.ogg  tv_season2_episode6.ogg',
        error: 'Gunakan ekspansi brace (e.g. {1..2} dan {1..6}) untuk membuat semua file sekaligus.',
        hint: 'touch tv_season{1..2}_episode{1..6}.ogg'
      }
    },
    {
      stepNumber: 3,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI' as const,
      instruction: 'Buat 8 file mystery_chapter1.odf sampai mystery_chapter8.odf di home.',
      expectedInputs: [
        {
          input: 'touch mystery_chapter{1..8}.odf',
          response: 'ls mys*\n# contoh output:\nmystery_chapter1.odf  mystery_chapter4.odf  mystery_chapter7.odf\nmystery_chapter2.odf  mystery_chapter5.odf  mystery_chapter8.odf\nmystery_chapter3.odf  mystery_chapter6.odf'
        }
      ],
      responses: {
        success: 'ls mys*\n# contoh output:\nmystery_chapter1.odf  mystery_chapter4.odf  mystery_chapter7.odf\nmystery_chapter2.odf  mystery_chapter5.odf  mystery_chapter8.odf\nmystery_chapter3.odf  mystery_chapter6.odf',
        error: 'Gunakan brace expansion {1..8} untuk membuat semua file chapter sekaligus.',
        hint: 'touch mystery_chapter{1..8}.odf'
      }
    },
    {
      stepNumber: 4,
      targetTerminal: 'serverb',
      interactionType: 'MULTI_INPUT' as const,
      instruction: 'Buat subdirektori season1 dan season2 di Videos, lalu pindahkan episode yang sesuai ke masing-masing season (gunakan hanya dua command untuk pemindahan).',
      expectedInputs: [
        {
          input: 'mkdir -p Videos/season{1..2}',
          response: 'Directories created successfully'
        },
        {
          input: 'mv tv_season1* Videos/season1',
          response: 'Files moved successfully'
        },
        {
          input: 'mv tv_season2* Videos/season2',
          response: 'Files moved successfully'
        },
        {
          input: 'ls -R Videos',
          response: 'Videos:\nseason1  season2\n\nVideos/season1:\ntv_season1_episode1.ogg  tv_season1_episode3.ogg  tv_season1_episode5.ogg\ntv_season1_episode2.ogg  tv_season1_episode4.ogg  tv_season1_episode6.ogg\n\nVideos/season2:\ntv_season2_episode1.ogg  tv_season2_episode3.ogg  tv_season2_episode5.ogg\ntv_season2_episode2.ogg  tv_season2_episode4.ogg  tv_season2_episode6.ogg'
        }
      ],
      responses: {
        success: 'Direktori Videos berisi dua subdirektori season1 dan season2 dengan file-file episode yang dipindahkan.',
        error: 'Pastikan pemindahan episode season1 dan season2 dilakukan ke folder yang benar; gunakan pola tv_season1* dan tv_season2*.',
        hint: 'mkdir -p Videos/season{1..2} && mv tv_season1* Videos/season1 && mv tv_season2* Videos/season2'
      }
    },
    {
      stepNumber: 5,
      targetTerminal: 'serverb',
      interactionType: 'MULTI_INPUT' as const,
      instruction: 'Buat hierarchy my_bestseller/chapters di dalam Documents, lalu buat tiga subdirektori editor, changes, vacation di dalam my_bestseller.',
      expectedInputs: [
        {
          input: 'mkdir -p Documents/my_bestseller/chapters',
          response: 'Directory created successfully'
        },
        {
          input: 'mkdir Documents/my_bestseller/{editor,changes,vacation}',
          response: 'Directories created successfully'
        },
        {
          input: 'ls -R Documents',
          response: 'Documents:\nmy_bestseller  project_plans\n\nDocuments/my_bestseller:\nchanges  chapters  editor  vacation\n\nDocuments/project_plans:\nseason1_project_plan.odf  season2_project_plan.odf'
        }
      ],
      responses: {
        success: 'Struktur Documents/my_bestseller dibuat beserta subdirektorinya.',
        error: 'Jika parent Documents belum ada, gunakan -p; jika my_bestseller sudah ada, gunakan sintaks tanpa -p untuk membuat anak direktori sekaligus.',
        hint: 'mkdir -p Documents/my_bestseller/chapters && mkdir Documents/my_bestseller/{editor,changes,vacation}'
      }
    },
    {
      stepNumber: 6,
      targetTerminal: 'serverb',
      interactionType: 'MULTI_INPUT' as const,
      instruction: 'Pindahkan semua mystery_chapter*.odf dari home ke Documents/my_bestseller/chapters, lalu kirim chapter 1-2 ke editor dan chapter 7-8 ke vacation (gunakan brace expansion).',
      expectedInputs: [
        {
          input: 'cd Documents/my_bestseller/chapters',
          response: 'Directory changed'
        },
        {
          input: 'mv ~/mystery_chapter* .',
          response: 'Files moved successfully'
        },
        {
          input: 'ls',
          response: 'mystery_chapter1.odf  mystery_chapter4.odf  mystery_chapter7.odf\nmystery_chapter2.odf  mystery_chapter5.odf  mystery_chapter8.odf\nmystery_chapter3.odf  mystery_chapter6.odf'
        },
        {
          input: 'mv mystery_chapter{1..2}.odf ../editor',
          response: 'Files moved successfully'
        },
        {
          input: 'mv mystery_chapter{7,8}.odf ../vacation',
          response: 'Files moved successfully'
        },
        {
          input: 'ls ../editor && ls ../vacation',
          response: 'Contents of ../editor:\nmystery_chapter1.odf  mystery_chapter2.odf\n\nContents of ../vacation:\nmystery_chapter7.odf  mystery_chapter8.odf'
        }
      ],
      responses: {
        success: 'File-file chapter sudah berpindah: 1-2 di editor, 7-8 di vacation, sisanya di chapters.',
        error: 'Gunakan brace expansion yang sesuai (rentang {1..2} dan daftar {7,8}), dan pastikan saat memindah dari ~ Anda berada di direktori chapters jika memakai relativ path.',
        hint: 'cd Documents/my_bestseller/chapters && mv ~/mystery_chapter* . && mv mystery_chapter{1..2}.odf ../editor && mv mystery_chapter{7,8}.odf ../vacation'
      }
    },
    {
      stepNumber: 7,
      targetTerminal: 'serverb',
      interactionType: 'MULTI_INPUT' as const,
      instruction: 'Dari ~/Videos/season2: salin episode1 ke ~/Documents/my_bestseller/vacation; lalu gunakan cd - untuk bolak-balik dan salin episode2 juga (lihat urutan di instruksi).',
      expectedInputs: [
        {
          input: 'cd ~/Videos/season2',
          response: 'Directory changed'
        },
        {
          input: 'cp *episode1.ogg ~/Documents/my_bestseller/vacation',
          response: 'File copied successfully'
        },
        {
          input: 'cd ~/Documents/my_bestseller/vacation',
          response: 'Directory changed'
        },
        {
          input: 'ls',
          response: 'mystery_chapter7.odf  mystery_chapter8.odf  tv_season2_episode1.ogg'
        },
        {
          input: 'cd -',
          response: '/home/student/Videos/season2'
        },
        {
          input: 'cp *episode2.ogg ~/Documents/my_bestseller/vacation',
          response: 'File copied successfully'
        },
        {
          input: 'cd -',
          response: '/home/student/Documents/my_bestseller/vacation'
        },
        {
          input: 'ls',
          response: 'mystery_chapter7.odf  tv_season2_episode1.ogg\nmystery_chapter8.odf  tv_season2_episode2.ogg'
        }
      ],
      responses: {
        success: 'tv_season2_episode1.ogg dan tv_season2_episode2.ogg berhasil disalin ke vacation; cd - menampilkan direktori sebelumnya seperti contoh.',
        error: 'Gunakan cd - untuk kembali ke direktori sebelumnya; pastikan pola *episodeX.ogg sesuai file yang ada.',
        hint: 'cd ~/Videos/season2 && cp *episode1.ogg ~/Documents/my_bestseller/vacation && cd ~/Documents/my_bestseller/vacation && ls && cd - && cp *episode2.ogg ~/Documents/my_bestseller/vacation && cd - && ls'
      }
    },
    {
      stepNumber: 8,
      targetTerminal: 'serverb',
      interactionType: 'MULTI_INPUT' as const,
      instruction: 'Salin mystery_chapter5.odf dan mystery_chapter6.odf dari chapters ke changes menggunakan pattern bracket (chapter[56]).',
      expectedInputs: [
        {
          input: 'cd ~/Documents/my_bestseller',
          response: 'Directory changed'
        },
        {
          input: 'cp chapters/mystery_chapter[56].odf changes',
          response: 'Files copied successfully'
        },
        {
          input: 'ls chapters',
          response: 'mystery_chapter3.odf  mystery_chapter5.odf\nmystery_chapter4.odf  mystery_chapter6.odf'
        },
        {
          input: 'ls changes',
          response: 'mystery_chapter5.odf  mystery_chapter6.odf'
        }
      ],
      responses: {
        success: 'File chapter 5 dan 6 tersalin ke direktori changes.',
        error: 'Pattern [56] akan mencocokkan karakter \'5\' atau \'6\' — pastikan sintaks tidak tertukar dengan brace.',
        hint: 'cp chapters/mystery_chapter[56].odf changes'
      }
    },
    {
      stepNumber: 9,
      targetTerminal: 'serverb',
      interactionType: 'MULTI_INPUT' as const,
      instruction: 'Di direktori changes: buat salinan mystery_chapter5.odf yang berisi tanggal (YYYY-MM-DD) dan yang berisi epoch seconds untuk memastikan nama unik.',
      expectedInputs: [
        {
          input: 'cd changes',
          response: 'Directory changed'
        },
        {
          input: 'cp mystery_chapter5.odf mystery_chapter5_$(date +%F).odf',
          response: 'File copied successfully'
        },
        {
          input: 'cp mystery_chapter5.odf mystery_chapter5_$(date +%s).odf',
          response: 'File copied successfully'
        },
        {
          input: 'ls',
          response: 'mystery_chapter5_1646644424.odf  mystery_chapter5.odf\nmystery_chapter5_2022-03-07.odf  mystery_chapter6.odf'
        }
      ],
      responses: {
        success: 'Terbentuk dua file baru: satu dengan tanggal (YYYY-MM-DD) dan satu dengan epoch seconds.',
        error: 'Gunakan $(date +%F) untuk format YYYY-MM-DD dan $(date +%s) untuk timestamp seconds.',
        hint: 'cp mystery_chapter5.odf mystery_chapter5_$(date +%F).odf && cp mystery_chapter5.odf mystery_chapter5_$(date +%s).odf'
      }
    },
    {
      stepNumber: 10,
      targetTerminal: 'serverb',
      interactionType: 'MULTI_INPUT' as const,
      instruction: 'Hapus direktori changes (hapus dulu isi jika perlu), lalu coba rm changes (akan gagal), gunakan rmdir untuk menghapusnya; lalu hapus vacation secara rekursif dan kembali ke home.',
      expectedInputs: [
        {
          input: 'cd changes',
          response: 'Directory changed'
        },
        {
          input: 'rm mystery*',
          response: 'Files removed successfully'
        },
        {
          input: 'cd ..',
          response: 'Directory changed'
        },
        {
          input: 'rm changes',
          response: 'rm: cannot remove \'changes\': Is a directory'
        },
        {
          input: 'rmdir changes',
          response: 'Directory removed successfully'
        },
        {
          input: 'ls',
          response: 'chapters  editor  vacation'
        },
        {
          input: 'rm -r vacation',
          response: 'Directory removed successfully'
        },
        {
          input: 'ls',
          response: 'chapters  editor'
        },
        {
          input: 'cd',
          response: 'Directory changed to home'
        }
      ],
      responses: {
        success: 'Directory changes dihapus dengan rmdir setelah isinya dihapus; vacation dihapus dengan rm -r; Anda kembali ke home.',
        error: 'Anda tidak bisa menghapus direktori yang masih berisi file dengan rm tanpa -r; rmdir hanya menghapus direktori kosong.',
        hint: 'Hapus file di dalam changes lalu rmdir changes; untuk vacation gunakan rm -r vacation'
      }
    },
    {
      stepNumber: 11,
      targetTerminal: 'serverb',
      interactionType: 'MULTI_INPUT' as const,
      instruction: 'Buat hard link backup untuk season2_project_plan.odf ke ~/Documents/backups/ (jika folder backups belum ada, buat dulu).',
      expectedInputs: [
        {
          input: 'mkdir ~/Documents/backups',
          response: 'Directory created successfully'
        },
        {
          input: 'ln ~/Documents/project_plans/season2_project_plan.odf ~/Documents/backups/season2_project_plan.odf.back',
          response: 'Hard link created successfully'
        },
        {
          input: 'ls -lR ~/Documents/',
          response: '/home/student/Documents/:\ntotal 0\ndrwxr-xr-x. 2 student student 43 Mar  7 04:18 backups\n drwxr-xr-x. 4 student student 36 Mar  7 04:16 my_bestseller\n drwxr-xr-x. 2 student student 70 Mar  7 03:50 project_plans\n\n/home/student/Documents/backups:\ntotal 0\n-rw-r--r--. 2 student student 0 Mar  7 03:50 season2_project_plan.odf.back\n\n/home/student/Documents/project_plans:\n-rw-r--r--. 1 student student 0 Mar  7 03:50 season1_project_plan.odf\n-rw-r--r--. 2 student student 0 Mar  7 03:50 season2_project_plan.odf\n\n(Note: link count 2 menunjukkan hard link berhasil.)'
        }
      ],
      responses: {
        success: 'Hard link dibuat; ls -lR menunjukkan season2_project_plan.odf dan season2_project_plan.odf.back dengan link count 2 (lihat contoh output).',
        error: 'Pastikan path sumber benar: ~/Documents/project_plans/season2_project_plan.odf; ln (tanpa -s) membuat hard link.',
        hint: 'mkdir ~/Documents/backups && ln ~/Documents/project_plans/season2_project_plan.odf ~/Documents/backups/season2_project_plan.odf.back'
      }
    }
  ]
};

async function seedChapter3Scenario() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/rhcsa-simulator');
    console.log('✅ Connected to MongoDB');

    // Find admin user to set as createdBy
    const adminUser = await UserModel.findOne({ role: 'admin' });
    if (!adminUser) {
      console.log('❌ Admin user not found. Please create an admin user first.');
      return;
    }

    // Check if scenario already exists
    const existingScenario = await ScenarioModel.findOne({ id: chapter3Scenario.id });
    if (existingScenario) {
      console.log('⚠️  Scenario already exists. Updating...');
      await ScenarioModel.updateOne({ id: chapter3Scenario.id }, chapter3Scenario);
      console.log('✅ Scenario updated successfully');
    } else {
      // Create new scenario
      const scenario = new ScenarioModel({
        ...chapter3Scenario,
        createdBy: adminUser._id
      });

      await scenario.save();
      console.log('✅ Scenario created successfully');
    }

    console.log(`📚 Scenario: ${chapter3Scenario.name}`);
    console.log(`🔧 Mode: ${chapter3Scenario.mode}`);
    console.log(`📊 Steps: ${chapter3Scenario.steps.length}`);
    console.log(`⏱️  Time Limit: ${chapter3Scenario.timeLimit} minutes`);

  } catch (error) {
    console.error('❌ Error seeding scenario:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

// Run seeder if called directly
if (require.main === module) {
  seedChapter3Scenario();
}

export { seedChapter3Scenario, chapter3Scenario };
