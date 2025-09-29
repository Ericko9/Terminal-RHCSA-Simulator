import mongoose from 'mongoose';
import { ScenarioModel, UserModel } from '../src/models';
import dotenv from 'dotenv';

dotenv.config();

const manageFilesTestScenario = {
  id: 'manage-files-test',
  name: 'Manage Files - Test Mode',
  description: 'Comprehensive test scenario covering file and directory management operations including creation, copying, moving, linking, and deletion. This test evaluates proficiency in command-line file operations.',
  mode: 'test' as const,
  difficulty: 'intermediate' as const,
  environmentType: 'standard-ssh' as const,
  multiTerminal: false,
  terminals: ['serverb'],
  timeLimit: 45,
  steps: [
    {
      stepNumber: 1,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Buat direktori project_plans di ~/Documents (jika Documents belum ada, gunakan -p).',
      expectedInputs: [
        { input: 'mkdir -p ~/Documents/project_plans', response: 'Directory created', isPassword: false }
      ],
      responses: {
        success: 'Correct! Directory created successfully.',
        error: 'Incorrect command. Use mkdir -p to create parent directories if needed.',
        hint: 'Use mkdir with -p flag to create parent directories.'
      },
      nextPromptConfig: {
        user: 'student',
        host: 'serverb',
        directory: '~',
        symbol: '$'
      }
    },
    {
      stepNumber: 2,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Buat dua file kosong season1_project_plan.odf dan season2_project_plan.odf di dalam ~/Documents/project_plans.',
      expectedInputs: [
        { input: 'touch ~/Documents/project_plans/{season1,season2}_project_plan.odf', response: 'Files created', isPassword: false }
      ],
      responses: {
        success: 'Correct! Project plan files created successfully.',
        error: 'Incorrect command. Use touch with brace expansion.',
        hint: 'Use brace expansion {season1,season2} to create multiple files.'
      }
    },
    {
      stepNumber: 3,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Tampilkan isi Documents secara rekursif untuk memverifikasi file baru.',
      expectedInputs: [
        { input: 'ls -lR Documents/', response: 'Documents/:\ntotal 0\ndrwxr-xr-x. 2 student student 70 Mar  7 03:50 project_plans\n\nDocuments/project_plans:\ntotal 0\n-rw-r--r--. 1 student student 0 Mar  7 03:50 season1_project_plan.odf\n-rw-r--r--. 1 student student 0 Mar  7 03:50 season2_project_plan.odf', isPassword: false }
      ],
      responses: {
        success: 'Correct! Directory structure verified successfully.',
        error: 'Incorrect command or output. Use ls -lR to show recursive listing.',
        hint: 'Use ls -lR for recursive long listing.'
      }
    },
    {
      stepNumber: 4,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Buat 12 file tv_seasonX_episodeY.ogg (2 season × 6 episode) di home.',
      expectedInputs: [
        { input: 'touch tv_season{1..2}_episode{1..6}.ogg', response: 'Files created', isPassword: false }
      ],
      responses: {
        success: 'Correct! TV episode files created successfully.',
        error: 'Incorrect command. Use brace expansion for ranges.',
        hint: 'Use {1..2} for season range and {1..6} for episode range.'
      }
    },
    {
      stepNumber: 5,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Periksa daftar file tv_* untuk memastikan semua 12 file dibuat.',
      expectedInputs: [
        { input: 'ls tv*', response: 'tv_season1_episode1.ogg  tv_season1_episode5.ogg  tv_season2_episode3.ogg\ntv_season1_episode2.ogg  tv_season1_episode6.ogg  tv_season2_episode4.ogg\ntv_season1_episode3.ogg  tv_season2_episode1.ogg  tv_season2_episode5.ogg\ntv_season1_episode4.ogg  tv_season2_episode2.ogg  tv_season2_episode6.ogg', isPassword: false }
      ],
      responses: {
        success: 'Correct! All TV episode files verified.',
        error: 'Incorrect command or output. Use ls tv* to list TV files.',
        hint: 'Use wildcard pattern tv* to match all TV files.'
      }
    },
    {
      stepNumber: 6,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Buat 8 file mystery_chapter1..8.odf di home.',
      expectedInputs: [
        { input: 'touch mystery_chapter{1..8}.odf', response: 'Files created', isPassword: false }
      ],
      responses: {
        success: 'Correct! Mystery chapter files created successfully.',
        error: 'Incorrect command. Use brace expansion for chapter range.',
        hint: 'Use {1..8} for chapter range.'
      }
    },
    {
      stepNumber: 7,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Periksa file mystery_chapter* untuk memastikan dibuat.',
      expectedInputs: [
        { input: 'ls mys*', response: 'mystery_chapter1.odf  mystery_chapter4.odf  mystery_chapter7.odf\nmystery_chapter2.odf  mystery_chapter5.odf  mystery_chapter8.odf\nmystery_chapter3.odf  mystery_chapter6.odf', isPassword: false }
      ],
      responses: {
        success: 'Correct! All mystery chapter files verified.',
        error: 'Incorrect command or output. Use ls mys* to list mystery files.',
        hint: 'Use wildcard pattern mys* to match mystery files.'
      }
    },
    {
      stepNumber: 8,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Buat subdirektori season1 dan season2 di Videos.',
      expectedInputs: [
        { input: 'mkdir -p Videos/season{1..2}', response: 'Directories created', isPassword: false }
      ],
      responses: {
        success: 'Correct! Season directories created successfully.',
        error: 'Incorrect command. Use mkdir -p with brace expansion.',
        hint: 'Use mkdir -p to create parent directories and brace expansion for ranges.'
      }
    },
    {
      stepNumber: 9,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Pindahkan semua tv_season1* ke Videos/season1.',
      expectedInputs: [
        { input: 'mv tv_season1* Videos/season1', response: 'Files moved', isPassword: false }
      ],
      responses: {
        success: 'Correct! Season 1 episodes moved successfully.',
        error: 'Incorrect command. Use mv with wildcard pattern.',
        hint: 'Use mv with pattern tv_season1* to move all season 1 files.'
      }
    },
    {
      stepNumber: 10,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Pindahkan semua tv_season2* ke Videos/season2.',
      expectedInputs: [
        { input: 'mv tv_season2* Videos/season2', response: 'Files moved', isPassword: false }
      ],
      responses: {
        success: 'Correct! Season 2 episodes moved successfully.',
        error: 'Incorrect command. Use mv with wildcard pattern.',
        hint: 'Use mv with pattern tv_season2* to move all season 2 files.'
      }
    },
    {
      stepNumber: 11,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Periksa struktur Videos secara rekursif.',
      expectedInputs: [
        { input: 'ls -R Videos', response: 'Videos:\nseason1  season2\n\nVideos/season1:\ntv_season1_episode1.ogg  tv_season1_episode3.ogg  tv_season1_episode5.ogg\ntv_season1_episode2.ogg  tv_season1_episode4.ogg  tv_season1_episode6.ogg\n\nVideos/season2:\ntv_season2_episode1.ogg  tv_season2_episode3.ogg  tv_season2_episode5.ogg\ntv_season2_episode2.ogg  tv_season2_episode4.ogg  tv_season2_episode6.ogg', isPassword: false }
      ],
      responses: {
        success: 'Correct! Video directory structure verified.',
        error: 'Incorrect command or output. Use ls -R for recursive listing.',
        hint: 'Use ls -R to show recursive directory structure.'
      }
    },
    {
      stepNumber: 12,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Buat Documents/my_bestseller/chapters (parents -p).',
      expectedInputs: [
        { input: 'mkdir -p Documents/my_bestseller/chapters', response: 'Directory created', isPassword: false }
      ],
      responses: {
        success: 'Correct! Book directory structure created.',
        error: 'Incorrect command. Use mkdir -p for nested directories.',
        hint: 'Use mkdir -p to create nested directory structure.'
      }
    },
    {
      stepNumber: 13,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Buat subdirektori editor, changes, vacation di my_bestseller.',
      expectedInputs: [
        { input: 'mkdir Documents/my_bestseller/{editor,changes,vacation}', response: 'Directories created', isPassword: false }
      ],
      responses: {
        success: 'Correct! Subdirectories created successfully.',
        error: 'Incorrect command. Use mkdir with brace expansion.',
        hint: 'Use brace expansion {editor,changes,vacation} for multiple directories.'
      }
    },
    {
      stepNumber: 14,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Periksa Documents secara rekursif untuk melihat struktur my_bestseller.',
      expectedInputs: [
        { input: 'ls -R Documents', response: 'Documents:\nmy_bestseller  project_plans\n\nDocuments/my_bestseller:\nchanges  chapters  editor  vacation\n\nDocuments/project_plans:\nseason1_project_plan.odf  season2_project_plan.odf', isPassword: false }
      ],
      responses: {
        success: 'Correct! Directory structure verified.',
        error: 'Incorrect command or output. Use ls -R for recursive listing.',
        hint: 'Use ls -R to show complete directory structure.'
      }
    },
    {
      stepNumber: 15,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Ganti direktori ke Documents/my_bestseller/chapters.',
      expectedInputs: [
        { input: 'cd Documents/my_bestseller/chapters', response: 'Directory changed', isPassword: false }
      ],
      responses: {
        success: 'Correct! Changed to chapters directory.',
        error: 'Incorrect command. Use cd to change directory.',
        hint: 'Use cd command to navigate to the chapters directory.'
      },
      nextPromptConfig: {
        user: 'student',
        host: 'serverb',
        directory: 'Documents/my_bestseller/chapters',
        symbol: '$'
      }
    },
    {
      stepNumber: 16,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Pindahkan semua mystery_chapter* dari home (~) ke direktori chapters saat ini.',
      expectedInputs: [
        { input: 'mv ~/mystery_chapter* .', response: 'Files moved', isPassword: false }
      ],
      responses: {
        success: 'Correct! Mystery chapters moved to current directory.',
        error: 'Incorrect command. Use mv with wildcard pattern.',
        hint: 'Use mv ~/mystery_chapter* . to move all mystery files to current directory.'
      }
    },
    {
      stepNumber: 17,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Periksa isi direktori chapters setelah pemindahan.',
      expectedInputs: [
        { input: 'ls', response: 'mystery_chapter1.odf  mystery_chapter4.odf  mystery_chapter7.odf\nmystery_chapter2.odf  mystery_chapter5.odf  mystery_chapter8.odf\nmystery_chapter3.odf  mystery_chapter6.odf', isPassword: false }
      ],
      responses: {
        success: 'Correct! All mystery chapters are in the directory.',
        error: 'Incorrect command or output. Use ls to list files.',
        hint: 'Use ls command to list files in current directory.'
      }
    },
    {
      stepNumber: 18,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Pindahkan chapter 1 dan 2 ke ../editor menggunakan brace range {1..2}.',
      expectedInputs: [
        { input: 'mv mystery_chapter{1..2}.odf ../editor', response: 'Files moved', isPassword: false }
      ],
      responses: {
        success: 'Correct! Chapters 1 and 2 moved to editor directory.',
        error: 'Incorrect command. Use mv with brace expansion.',
        hint: 'Use brace expansion {1..2} to select chapters 1 and 2.'
      }
    },
    {
      stepNumber: 19,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Pindahkan chapter 7 dan 8 ke ../vacation menggunakan brace list {7,8}.',
      expectedInputs: [
        { input: 'mv mystery_chapter{7,8}.odf ../vacation', response: 'Files moved', isPassword: false }
      ],
      responses: {
        success: 'Correct! Chapters 7 and 8 moved to vacation directory.',
        error: 'Incorrect command. Use mv with brace expansion.',
        hint: 'Use brace expansion {7,8} to select chapters 7 and 8.'
      }
    },
    {
      stepNumber: 20,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Tampilkan isi ../editor dan ../vacation untuk verifikasi.',
      expectedInputs: [
        { input: 'ls ../editor && ls ../vacation', response: 'Contents of ../editor:\nmystery_chapter1.odf  mystery_chapter2.odf\n\nContents of ../vacation:\nmystery_chapter7.odf  mystery_chapter8.odf', isPassword: false }
      ],
      responses: {
        success: 'Correct! Files moved to correct directories.',
        error: 'Incorrect command or output. Use ls on both directories.',
        hint: 'Use ls ../editor && ls ../vacation to check both directories.'
      }
    },
    {
      stepNumber: 21,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Ganti direktori ke ~/Videos/season2.',
      expectedInputs: [
        { input: 'cd ~/Videos/season2', response: 'Directory changed', isPassword: false }
      ],
      responses: {
        success: 'Correct! Changed to season2 directory.',
        error: 'Incorrect command. Use cd to change directory.',
        hint: 'Use cd ~/Videos/season2 to navigate to the directory.'
      },
      nextPromptConfig: {
        user: 'student',
        host: 'serverb',
        directory: 'Videos/season2',
        symbol: '$'
      }
    },
    {
      stepNumber: 22,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Salin episode1 dari season2 ke ~/Documents/my_bestseller/vacation.',
      expectedInputs: [
        { input: 'cp *episode1.ogg ~/Documents/my_bestseller/vacation', response: 'File copied', isPassword: false }
      ],
      responses: {
        success: 'Correct! Episode 1 copied to vacation directory.',
        error: 'Incorrect command. Use cp with wildcard pattern.',
        hint: 'Use cp *episode1.ogg to copy episode 1 file.'
      }
    },
    {
      stepNumber: 23,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Ganti direktori ke ~/Documents/my_bestseller/vacation (cek file di sana).',
      expectedInputs: [
        { input: 'cd ~/Documents/my_bestseller/vacation', response: 'Directory changed', isPassword: false }
      ],
      responses: {
        success: 'Correct! Changed to vacation directory.',
        error: 'Incorrect command. Use cd to change directory.',
        hint: 'Use cd ~/Documents/my_bestseller/vacation to navigate.'
      },
      nextPromptConfig: {
        user: 'student',
        host: 'serverb',
        directory: 'Documents/my_bestseller/vacation',
        symbol: '$'
      }
    },
    {
      stepNumber: 24,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'List file di directory vacation.',
      expectedInputs: [
        { input: 'ls', response: 'mystery_chapter7.odf  mystery_chapter8.odf  tv_season2_episode1.ogg', isPassword: false }
      ],
      responses: {
        success: 'Correct! Files listed in vacation directory.',
        error: 'Incorrect command or output. Use ls to list files.',
        hint: 'Use ls command to list files in current directory.'
      }
    },
    {
      stepNumber: 25,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Gunakan cd - untuk kembali ke direktori sebelumnya (should output path) — frontend/back-end harus mendukung "last directory" untuk cd - behavior.',
      expectedInputs: [
        { input: 'cd -', response: '/home/student/Videos/season2', isPassword: false }
      ],
      responses: {
        success: 'Correct! Returned to previous directory.',
        error: 'Incorrect command. Use cd - to go back.',
        hint: 'Use cd - to return to the previous directory.'
      },
      nextPromptConfig: {
        user: 'student',
        host: 'serverb',
        directory: 'Videos/season2',
        symbol: '$'
      }
    },
    {
      stepNumber: 26,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Dari season2, salin episode2 ke vacation.',
      expectedInputs: [
        { input: 'cp *episode2.ogg ~/Documents/my_bestseller/vacation', response: 'File copied', isPassword: false }
      ],
      responses: {
        success: 'Correct! Episode 2 copied to vacation directory.',
        error: 'Incorrect command. Use cp with wildcard pattern.',
        hint: 'Use cp *episode2.ogg to copy episode 2 file.'
      }
    },
    {
      stepNumber: 27,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Gunakan cd - lagi untuk kembali ke vacation.',
      expectedInputs: [
        { input: 'cd -', response: '/home/student/Documents/my_bestseller/vacation', isPassword: false }
      ],
      responses: {
        success: 'Correct! Returned to vacation directory.',
        error: 'Incorrect command. Use cd - to go back.',
        hint: 'Use cd - to return to the previous directory.'
      },
      nextPromptConfig: {
        user: 'student',
        host: 'serverb',
        directory: 'Documents/my_bestseller/vacation',
        symbol: '$'
      }
    },
    {
      stepNumber: 28,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'List isi vacation untuk memastikan episode2 juga sudah ada.',
      expectedInputs: [
        { input: 'ls', response: 'mystery_chapter7.odf  tv_season2_episode1.ogg\nmystery_chapter8.odf  tv_season2_episode2.ogg', isPassword: false }
      ],
      responses: {
        success: 'Correct! Both episodes are in vacation directory.',
        error: 'Incorrect command or output. Use ls to list files.',
        hint: 'Use ls command to list files in current directory.'
      }
    },
    {
      stepNumber: 29,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Kembali ke ~/Documents/my_bestseller.',
      expectedInputs: [
        { input: 'cd ~/Documents/my_bestseller', response: 'Directory changed', isPassword: false }
      ],
      responses: {
        success: 'Correct! Changed to my_bestseller directory.',
        error: 'Incorrect command. Use cd to change directory.',
        hint: 'Use cd ~/Documents/my_bestseller to navigate.'
      },
      nextPromptConfig: {
        user: 'student',
        host: 'serverb',
        directory: 'Documents/my_bestseller',
        symbol: '$'
      }
    },
    {
      stepNumber: 30,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Copy chapters/mystery_chapter[56].odf ke direktori changes (pakai bracket pattern).',
      expectedInputs: [
        { input: 'cp chapters/mystery_chapter[56].odf changes', response: 'Files copied', isPassword: false }
      ],
      responses: {
        success: 'Correct! Chapters 5 and 6 copied to changes directory.',
        error: 'Incorrect command. Use cp with bracket pattern.',
        hint: 'Use bracket pattern [56] to select chapters 5 and 6.'
      }
    },
    {
      stepNumber: 31,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'List isi chapters untuk verifikasi.',
      expectedInputs: [
        { input: 'ls chapters', response: 'mystery_chapter3.odf  mystery_chapter5.odf\nmystery_chapter4.odf  mystery_chapter6.odf', isPassword: false }
      ],
      responses: {
        success: 'Correct! Chapters directory contents verified.',
        error: 'Incorrect command or output. Use ls to list files.',
        hint: 'Use ls chapters to list files in chapters directory.'
      }
    },
    {
      stepNumber: 32,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'List isi changes untuk verifikasi file tersalin.',
      expectedInputs: [
        { input: 'ls changes', response: 'mystery_chapter5.odf  mystery_chapter6.odf', isPassword: false }
      ],
      responses: {
        success: 'Correct! Changes directory contents verified.',
        error: 'Incorrect command or output. Use ls to list files.',
        hint: 'Use ls changes to list files in changes directory.'
      }
    },
    {
      stepNumber: 33,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Masuk ke direktori changes.',
      expectedInputs: [
        { input: 'cd changes', response: 'Directory changed', isPassword: false }
      ],
      responses: {
        success: 'Correct! Changed to changes directory.',
        error: 'Incorrect command. Use cd to change directory.',
        hint: 'Use cd changes to navigate to the directory.'
      },
      nextPromptConfig: {
        user: 'student',
        host: 'serverb',
        directory: 'Documents/my_bestseller/changes',
        symbol: '$'
      }
    },
    {
      stepNumber: 34,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Salin mystery_chapter5.odf dengan menambah tanggal (YYYY-MM-DD) pada nama file.',
      expectedInputs: [
        { input: 'cp mystery_chapter5.odf mystery_chapter5_$(date +%F).odf', response: 'File copied', isPassword: false }
      ],
      responses: {
        success: 'Correct! File copied with date suffix.',
        error: 'Incorrect command. Use cp with date command substitution.',
        hint: 'Use $(date +%F) for YYYY-MM-DD format in filename.'
      }
    },
    {
      stepNumber: 35,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Salin mystery_chapter5.odf dengan menambah epoch seconds pada nama file.',
      expectedInputs: [
        { input: 'cp mystery_chapter5.odf mystery_chapter5_$(date +%s).odf', response: 'File copied', isPassword: false }
      ],
      responses: {
        success: 'Correct! File copied with timestamp suffix.',
        error: 'Incorrect command. Use cp with date command substitution.',
        hint: 'Use $(date +%s) for epoch seconds in filename.'
      }
    },
    {
      stepNumber: 36,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'List isi changes untuk melihat file salinan dengan tanggal dan timestamp.',
      expectedInputs: [
        { input: 'ls', response: 'mystery_chapter5_1646644424.odf  mystery_chapter5.odf\nmystery_chapter5_2022-03-07.odf  mystery_chapter6.odf', isPassword: false }
      ],
      responses: {
        success: 'Correct! All files with timestamps are visible.',
        error: 'Incorrect command or output. Use ls to list files.',
        hint: 'Use ls command to list all files in current directory.'
      }
    },
    {
      stepNumber: 37,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Hapus file-file di dalam changes (sebagai persiapan menghapus direktori).',
      expectedInputs: [
        { input: 'rm mystery*', response: 'Files removed', isPassword: false }
      ],
      responses: {
        success: 'Correct! All mystery files removed from changes directory.',
        error: 'Incorrect command. Use rm with wildcard pattern.',
        hint: 'Use rm mystery* to remove all mystery files.'
      }
    },
    {
      stepNumber: 38,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Kembali ke parent (my_bestseller).',
      expectedInputs: [
        { input: 'cd ..', response: 'Directory changed', isPassword: false }
      ],
      responses: {
        success: 'Correct! Returned to parent directory.',
        error: 'Incorrect command. Use cd .. to go up one level.',
        hint: 'Use cd .. to go to the parent directory.'
      },
      nextPromptConfig: {
        user: 'student',
        host: 'serverb',
        directory: 'Documents/my_bestseller',
        symbol: '$'
      }
    },
    {
      stepNumber: 39,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Coba hapus direktori changes dengan rm (harus gagal karena rm tanpa -r pada direktori).',
      expectedInputs: [
        { input: 'rm changes', response: 'rm: cannot remove \'changes\': Is a directory', isPassword: false }
      ],
      responses: {
        success: 'Correct! rm failed as expected because changes is a directory.',
        error: 'Incorrect command or output. Use rm on directory without -r.',
        hint: 'rm without -r flag should fail on directories.'
      }
    },
    {
      stepNumber: 40,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Hapus direktori changes yang kosong dengan rmdir.',
      expectedInputs: [
        { input: 'rmdir changes', response: 'Directory removed', isPassword: false }
      ],
      responses: {
        success: 'Correct! Empty directory removed successfully.',
        error: 'Incorrect command. Use rmdir to remove empty directory.',
        hint: 'Use rmdir command to remove empty directories.'
      }
    },
    {
      stepNumber: 41,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Periksa struktur my_bestseller setelah penghapusan changes.',
      expectedInputs: [
        { input: 'ls', response: 'chapters  editor  vacation', isPassword: false }
      ],
      responses: {
        success: 'Correct! Directory structure updated correctly.',
        error: 'Incorrect command or output. Use ls to list directories.',
        hint: 'Use ls command to list remaining directories.'
      }
    },
    {
      stepNumber: 42,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Hapus direktori vacation secara rekursif dengan rm -r.',
      expectedInputs: [
        { input: 'rm -r vacation', response: 'Directory removed', isPassword: false }
      ],
      responses: {
        success: 'Correct! Vacation directory removed recursively.',
        error: 'Incorrect command. Use rm -r for recursive removal.',
        hint: 'Use rm -r flag to remove directories recursively.'
      }
    },
    {
      stepNumber: 43,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Periksa isi my_bestseller setelah menghapus vacation.',
      expectedInputs: [
        { input: 'ls', response: 'chapters  editor', isPassword: false }
      ],
      responses: {
        success: 'Correct! Only chapters and editor directories remain.',
        error: 'Incorrect command or output. Use ls to list directories.',
        hint: 'Use ls command to list remaining directories.'
      }
    },
    {
      stepNumber: 44,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Buat backup directory di ~/Documents jika belum ada.',
      expectedInputs: [
        { input: 'mkdir ~/Documents/backups', response: 'Directory created', isPassword: false }
      ],
      responses: {
        success: 'Correct! Backup directory created successfully.',
        error: 'Incorrect command. Use mkdir to create backup directory.',
        hint: 'Use mkdir ~/Documents/backups to create backup directory.'
      }
    },
    {
      stepNumber: 45,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Buat hard link untuk season2_project_plan.odf di ~/Documents/backups/',
      expectedInputs: [
        { input: 'ln ~/Documents/project_plans/season2_project_plan.odf ~/Documents/backups/season2_project_plan.odf.back', response: 'Hard link created', isPassword: false }
      ],
      responses: {
        success: 'Correct! Hard link created successfully.',
        error: 'Incorrect command. Use ln for creating hard links.',
        hint: 'Use ln command to create hard links between files.'
      }
    },
    {
      stepNumber: 46,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Periksa daftar rekursif di ~/Documents untuk melihat link count 2 pada file yang digandakan.',
      expectedInputs: [
        { input: 'ls -lR ~/Documents/', response: '/home/student/Documents/:\ntotal 0\ndrwxr-xr-x. 2 student student 43 Mar  7 04:18 backups\n drwxr-xr-x. 4 student student 36 Mar  7 04:16 my_bestseller\n drwxr-xr-x. 2 student student 70 Mar  7 03:50 project_plans\n\n/home/student/Documents/backups:\ntotal 0\n-rw-r--r--. 2 student student 0 Mar  7 03:50 season2_project_plan.odf.back\n\n/home/student/Documents/project_plans:\n-rw-r--r--. 1 student student 0 Mar  7 03:50 season1_project_plan.odf\n-rw-r--r--. 2 student student 0 Mar  7 03:50 season2_project_plan.odf', isPassword: false }
      ],
      responses: {
        success: 'Correct! Hard link created with link count 2.',
        error: 'Incorrect command or output. Use ls -lR to show link counts.',
        hint: 'Use ls -lR to show recursive listing with link counts.'
      }
    }
  ]
};

const seedManageFilesTestScenario = async () => {
  try {
    console.log('🌱 Starting Manage Files Test Scenario seeding...');

    // Check if scenario already exists
    const existingScenario = await ScenarioModel.findOne({ id: 'manage-files-test' });
    if (existingScenario) {
      console.log('⚠️  Manage Files Test Scenario already exists, skipping...');
      return;
    }

    // Get admin user for createdBy field
    const adminUser = await UserModel.findOne({ role: 'admin' });
    if (!adminUser) {
      console.log('❌ Admin user not found, please run create-admin-user seeder first');
      return;
    }

    // Create the scenario
    const scenario = new ScenarioModel({
      ...manageFilesTestScenario,
      createdBy: adminUser._id
    });

    await scenario.save();
    console.log('✅ Manage Files Test Scenario seeded successfully!');
    console.log(`📋 Scenario: ${scenario.name}`);
    console.log(`🔢 Steps: ${scenario.steps.length}`);
    console.log(`⏱️  Time Limit: ${scenario.timeLimit} minutes`);
    console.log(`🎯 Mode: ${scenario.mode}`);
    console.log(`📊 Difficulty: ${scenario.difficulty}`);

  } catch (error) {
    console.error('❌ Error seeding Manage Files Test Scenario:', error);
    throw error;
  }
};

// Run seeder if called directly
if (require.main === module) {
  mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/rhcsa-simulator')
    .then(async () => {
      console.log('📱 Connected to MongoDB');
      await seedManageFilesTestScenario();
      console.log('🏁 Seeding completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Database connection error:', error);
      process.exit(1);
    });
}

export { seedManageFilesTestScenario, manageFilesTestScenario };
