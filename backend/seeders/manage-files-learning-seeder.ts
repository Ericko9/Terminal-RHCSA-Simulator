import mongoose from 'mongoose';
import { ScenarioModel, UserModel } from '../src/models';
import dotenv from 'dotenv';

dotenv.config();

const manageFilesLearningScenario = {
  id: 'manage-files-learning',
  name: 'Manage Files from the Command Line — Learning Mode',
  description: 'Pelajari cara mengelola file dan direktori dari command line dengan panduan langkah demi langkah. Tutorial ini mencakup pembuatan, pemindahan, penyalinan, penghapusan file/direktori, serta pembuatan hard link.',
  mode: 'learning' as const,
  difficulty: 'beginner' as const,
  environmentType: 'standard-ssh' as const,
  multiTerminal: false,
  terminals: ['serverb'],
  timeLimit: 60,
  steps: [
    {
      stepNumber: 1,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Mari kita mulai dengan membuat direktori project_plans di dalam folder Documents. Jika folder Documents belum ada, gunakan opsi -p untuk membuatnya juga.',
      expectedInputs: [
        { input: 'mkdir -p ~/Documents/project_plans', response: 'Directory created', isPassword: false }
      ],
      responses: {
        success: 'Bagus! Anda berhasil membuat direktori project_plans beserta parent directory Documents jika belum ada.',
        error: 'Perintah mkdir -p ~/Documents/project_plans akan membuat direktori project_plans di dalam Documents, dan juga membuat Documents jika belum ada.',
        hint: 'Gunakan mkdir dengan opsi -p untuk membuat direktori beserta parent directories yang diperlukan.'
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
      instruction: 'Sekarang buat dua file project plan kosong: season1_project_plan.odf dan season2_project_plan.odf di dalam direktori project_plans yang baru saja dibuat.',
      expectedInputs: [
        { input: 'touch ~/Documents/project_plans/{season1,season2}_project_plan.odf', response: 'Files created', isPassword: false }
      ],
      responses: {
        success: 'Excellent! Anda berhasil membuat kedua file project plan menggunakan brace expansion.',
        error: 'Brace expansion {season1,season2} memungkinkan kita membuat multiple files sekaligus.',
        hint: 'Gunakan touch dengan brace expansion {season1,season2} untuk membuat kedua file sekaligus.'
      }
    },
    {
      stepNumber: 3,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Mari verifikasi bahwa file-file tersebut telah dibuat dengan benar. Gunakan ls -lR untuk melihat struktur direktori Documents secara rekursif.',
      expectedInputs: [
        { input: 'ls -lR Documents/', response: 'Documents/:\ntotal 0\ndrwxr-xr-x. 2 student student 70 Mar  7 03:50 project_plans\n\nDocuments/project_plans:\ntotal 0\n-rw-r--r--. 1 student student 0 Mar  7 03:50 season1_project_plan.odf\n-rw-r--r--. 1 student student 0 Mar  7 03:50 season2_project_plan.odf', isPassword: false }
      ],
      responses: {
        success: 'Sempurna! Struktur direktori dan file terlihat benar. Anda dapat melihat project_plans dengan kedua file di dalamnya.',
        error: 'Opsi -l menampilkan detail file, -R menampilkan secara rekursif.',
        hint: 'Gunakan ls -lR untuk melihat detail file dan struktur direktori secara rekursif.'
      }
    },
    {
      stepNumber: 4,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Sekarang kita akan membuat file TV series. Buat 12 file episode untuk 2 season (6 episode per season) dengan pola nama tv_seasonX_episodeY.ogg.',
      expectedInputs: [
        { input: 'touch tv_season{1..2}_episode{1..6}.ogg', response: 'Files created', isPassword: false }
      ],
      responses: {
        success: 'Hebat! Anda berhasil membuat 12 file episode TV series menggunakan brace expansion untuk ranges.',
        error: 'Brace expansion {1..2} untuk season dan {1..6} untuk episode memungkinkan pembuatan 12 file sekaligus.',
        hint: 'Gunakan touch tv_season{1..2}_episode{1..6}.ogg untuk membuat 12 file sekaligus.'
      }
    },
    {
      stepNumber: 5,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Verifikasi bahwa semua 12 file TV episode telah dibuat dengan benar menggunakan wildcard pattern.',
      expectedInputs: [
        { input: 'ls tv*', response: 'tv_season1_episode1.ogg  tv_season1_episode5.ogg  tv_season2_episode3.ogg\ntv_season1_episode2.ogg  tv_season1_episode6.ogg  tv_season2_episode4.ogg\ntv_season1_episode3.ogg  tv_season2_episode1.ogg  tv_season2_episode5.ogg\ntv_season1_episode4.ogg  tv_season2_episode2.ogg  tv_season2_episode6.ogg', isPassword: false }
      ],
      responses: {
        success: 'Bagus! Semua 12 file TV episode terlihat dengan benar. Wildcard pattern tv* sangat berguna untuk filtering.',
        error: 'Wildcard * mencocokkan semua karakter setelah tv_.',
        hint: 'Gunakan ls tv* untuk melihat semua file yang dimulai dengan tv_.'
      }
    },
    {
      stepNumber: 6,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Mari buat file mystery novel chapters. Buat 8 file chapter dari 1 sampai 8 dengan format mystery_chapterX.odf.',
      expectedInputs: [
        { input: 'touch mystery_chapter{1..8}.odf', response: 'Files created', isPassword: false }
      ],
      responses: {
        success: 'Excellent! Anda berhasil membuat 8 file chapter mystery novel menggunakan range expansion.',
        error: 'Brace expansion {1..8} membuat sequence dari 1 sampai 8.',
        hint: 'Gunakan touch mystery_chapter{1..8}.odf untuk membuat 8 file chapter sekaligus.'
      }
    },
    {
      stepNumber: 7,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Verifikasi file mystery chapters menggunakan pattern yang sesuai.',
      expectedInputs: [
        { input: 'ls mys*', response: 'mystery_chapter1.odf  mystery_chapter4.odf  mystery_chapter7.odf\nmystery_chapter2.odf  mystery_chapter5.odf  mystery_chapter8.odf\nmystery_chapter3.odf  mystery_chapter6.odf', isPassword: false }
      ],
      responses: {
        success: 'Sempurna! Semua 8 file mystery chapter terlihat dengan benar.',
        error: 'Pattern mys* mencocokkan semua file yang dimulai dengan mys.',
        hint: 'Gunakan ls mys* untuk melihat semua file mystery.'
      }
    },
    {
      stepNumber: 8,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Sekarang kita akan membuat struktur direktori untuk TV series. Buat subdirektori season1 dan season2 di dalam folder Videos.',
      expectedInputs: [
        { input: 'mkdir -p Videos/season{1..2}', response: 'Directories created', isPassword: false }
      ],
      responses: {
        success: 'Bagus! Anda berhasil membuat struktur direktori Videos/season1 dan Videos/season2.',
        error: 'Opsi -p memastikan parent directory (Videos) juga dibuat jika belum ada.',
        hint: 'Gunakan mkdir -p Videos/season{1..2} untuk membuat nested directories.'
      }
    },
    {
      stepNumber: 9,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Mari kita pindahkan file TV episodes ke direktori yang sesuai. Pindahkan semua file tv_season1* ke Videos/season1.',
      expectedInputs: [
        { input: 'mv tv_season1* Videos/season1', response: 'Files moved', isPassword: false }
      ],
      responses: {
        success: 'Excellent! Season 1 episodes berhasil dipindahkan ke direktori yang tepat.',
        error: 'Wildcard * mencocokkan semua file yang dimulai dengan tv_season1.',
        hint: 'Gunakan mv tv_season1* Videos/season1 untuk memindahkan semua episode season 1.'
      }
    },
    {
      stepNumber: 10,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Sekarang pindahkan semua file tv_season2* ke Videos/season2.',
      expectedInputs: [
        { input: 'mv tv_season2* Videos/season2', response: 'Files moved', isPassword: false }
      ],
      responses: {
        success: 'Sempurna! Season 2 episodes juga berhasil dipindahkan ke direktori yang tepat.',
        error: 'Pattern tv_season2* mencocokkan semua file season 2.',
        hint: 'Gunakan mv tv_season2* Videos/season2 untuk memindahkan semua episode season 2.'
      }
    },
    {
      stepNumber: 11,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Mari verifikasi struktur direktori Videos untuk memastikan semua file sudah dipindahkan dengan benar.',
      expectedInputs: [
        { input: 'ls -R Videos', response: 'Videos:\nseason1  season2\n\nVideos/season1:\ntv_season1_episode1.ogg  tv_season1_episode3.ogg  tv_season1_episode5.ogg\ntv_season1_episode2.ogg  tv_season1_episode4.ogg  tv_season1_episode6.ogg\n\nVideos/season2:\ntv_season2_episode1.ogg  tv_season2_episode3.ogg  tv_season2_episode5.ogg\ntv_season2_episode2.ogg  tv_season2_episode4.ogg  tv_season2_episode6.ogg', isPassword: false }
      ],
      responses: {
        success: 'Hebat! Struktur direktori Videos terlihat sempurna dengan semua episode di tempat yang tepat.',
        error: 'Opsi -R menampilkan struktur direktori secara rekursif.',
        hint: 'Gunakan ls -R Videos untuk melihat struktur lengkap direktori Videos.'
      }
    },
    {
      stepNumber: 12,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Sekarang kita akan membuat struktur direktori yang lebih kompleks. Buat direktori Documents/my_bestseller/chapters dengan satu perintah.',
      expectedInputs: [
        { input: 'mkdir -p Documents/my_bestseller/chapters', response: 'Directory created', isPassword: false }
      ],
      responses: {
        success: 'Bagus! Anda berhasil membuat nested directory structure untuk buku bestseller.',
        error: 'Opsi -p memungkinkan pembuatan multiple nested directories.',
        hint: 'Gunakan mkdir -p Documents/my_bestseller/chapters untuk membuat nested directories.'
      }
    },
    {
      stepNumber: 13,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Buat tiga subdirektori sekaligus di dalam my_bestseller: editor, changes, dan vacation.',
      expectedInputs: [
        { input: 'mkdir Documents/my_bestseller/{editor,changes,vacation}', response: 'Directories created', isPassword: false }
      ],
      responses: {
        success: 'Excellent! Ketiga subdirektori berhasil dibuat menggunakan brace expansion.',
        error: 'Brace expansion memungkinkan pembuatan multiple directories sekaligus.',
        hint: 'Gunakan mkdir Documents/my_bestseller/{editor,changes,vacation} untuk membuat tiga direktori sekaligus.'
      }
    },
    {
      stepNumber: 14,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Verifikasi struktur direktori Documents untuk melihat semua direktori yang telah dibuat.',
      expectedInputs: [
        { input: 'ls -R Documents', response: 'Documents:\nmy_bestseller  project_plans\n\nDocuments/my_bestseller:\nchanges  chapters  editor  vacation\n\nDocuments/project_plans:\nseason1_project_plan.odf  season2_project_plan.odf', isPassword: false }
      ],
      responses: {
        success: 'Sempurna! Struktur direktori Documents terlihat lengkap dengan semua subdirektori.',
        error: 'Perintah ini menampilkan struktur lengkap Documents.',
        hint: 'Gunakan ls -R Documents untuk melihat struktur lengkap direktori Documents.'
      }
    },
    {
      stepNumber: 15,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Mari pindah ke direktori chapters yang baru saja dibuat untuk mulai mengorganisir file mystery chapters.',
      expectedInputs: [
        { input: 'cd Documents/my_bestseller/chapters', response: 'Directory changed', isPassword: false }
      ],
      responses: {
        success: 'Bagus! Anda sekarang berada di direktori chapters dan siap untuk mengorganisir file.',
        error: 'Perintah cd digunakan untuk berpindah direktori.',
        hint: 'Gunakan cd Documents/my_bestseller/chapters untuk berpindah ke direktori chapters.'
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
      instruction: 'Sekarang pindahkan semua file mystery_chapter* dari home directory (~) ke direktori chapters saat ini.',
      expectedInputs: [
        { input: 'mv ~/mystery_chapter* .', response: 'Files moved', isPassword: false }
      ],
      responses: {
        success: 'Excellent! Semua file mystery chapters berhasil dipindahkan ke direktori chapters.',
        error: 'Titik (.) merepresentasikan direktori saat ini.',
        hint: 'Gunakan mv ~/mystery_chapter* . untuk memindahkan semua file ke direktori saat ini.'
      }
    },
    {
      stepNumber: 17,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Verifikasi bahwa semua file mystery chapters sudah berada di direktori chapters.',
      expectedInputs: [
        { input: 'ls', response: 'mystery_chapter1.odf  mystery_chapter4.odf  mystery_chapter7.odf\nmystery_chapter2.odf  mystery_chapter5.odf  mystery_chapter8.odf\nmystery_chapter3.odf  mystery_chapter6.odf', isPassword: false }
      ],
      responses: {
        success: 'Sempurna! Semua 8 file mystery chapters terlihat di direktori chapters.',
        error: 'Perintah ls menampilkan isi direktori saat ini.',
        hint: 'Gunakan ls untuk melihat semua file di direktori chapters.'
      }
    },
    {
      stepNumber: 18,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Mari kita organisir chapters berdasarkan kategori. Pindahkan chapter 1 dan 2 ke direktori ../editor menggunakan brace range.',
      expectedInputs: [
        { input: 'mv mystery_chapter{1..2}.odf ../editor', response: 'Files moved', isPassword: false }
      ],
      responses: {
        success: 'Bagus! Chapters 1 dan 2 berhasil dipindahkan ke direktori editor.',
        error: 'Brace expansion {1..2} memilih chapter 1 dan 2.',
        hint: 'Gunakan mv mystery_chapter{1..2}.odf ../editor untuk memindahkan chapters 1 dan 2.'
      }
    },
    {
      stepNumber: 19,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Sekarang pindahkan chapters 7 dan 8 ke direktori ../vacation menggunakan brace list.',
      expectedInputs: [
        { input: 'mv mystery_chapter{7,8}.odf ../vacation', response: 'Files moved', isPassword: false }
      ],
      responses: {
        success: 'Excellent! Chapters 7 dan 8 berhasil dipindahkan ke direktori vacation.',
        error: 'Brace expansion {7,8} memilih chapter 7 dan 8.',
        hint: 'Gunakan mv mystery_chapter{7,8}.odf ../vacation untuk memindahkan chapters 7 dan 8.'
      }
    },
    {
      stepNumber: 20,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Verifikasi bahwa file telah dipindahkan ke direktori yang tepat dengan memeriksa isi direktori editor dan vacation.',
      expectedInputs: [
        { input: 'ls ../editor && ls ../vacation', response: 'Contents of ../editor:\nmystery_chapter1.odf  mystery_chapter2.odf\n\nContents of ../vacation:\nmystery_chapter7.odf  mystery_chapter8.odf', isPassword: false }
      ],
      responses: {
        success: 'Sempurna! File telah terorganisir dengan benar di direktori editor dan vacation.',
        error: 'Perintah ini memeriksa isi kedua direktori.',
        hint: 'Gunakan ls ../editor && ls ../vacation untuk memeriksa kedua direktori.'
      }
    },
    {
      stepNumber: 21,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Mari kita pindah ke direktori Videos/season2 untuk melakukan operasi copy.',
      expectedInputs: [
        { input: 'cd ~/Videos/season2', response: 'Directory changed', isPassword: false }
      ],
      responses: {
        success: 'Bagus! Anda sekarang berada di direktori season2.',
        error: 'Gunakan path absolut untuk memastikan navigasi yang benar.',
        hint: 'Gunakan cd ~/Videos/season2 untuk berpindah ke direktori season2.'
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
      instruction: 'Salin episode1 dari season2 ke direktori ~/Documents/my_bestseller/vacation.',
      expectedInputs: [
        { input: 'cp *episode1.ogg ~/Documents/my_bestseller/vacation', response: 'File copied', isPassword: false }
      ],
      responses: {
        success: 'Excellent! Episode 1 berhasil disalin ke direktori vacation.',
        error: 'Wildcard *episode1.ogg mencocokkan file episode1 di season2.',
        hint: 'Gunakan cp *episode1.ogg ~/Documents/my_bestseller/vacation untuk menyalin episode 1.'
      }
    },
    {
      stepNumber: 23,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Mari pindah ke direktori vacation untuk memeriksa file yang baru saja disalin.',
      expectedInputs: [
        { input: 'cd ~/Documents/my_bestseller/vacation', response: 'Directory changed', isPassword: false }
      ],
      responses: {
        success: 'Bagus! Anda sekarang berada di direktori vacation.',
        error: 'Gunakan path absolut untuk memastikan navigasi yang benar.',
        hint: 'Gunakan cd ~/Documents/my_bestseller/vacation untuk berpindah ke direktori vacation.'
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
      instruction: 'List isi direktori vacation untuk memastikan episode1 sudah ada di sana.',
      expectedInputs: [
        { input: 'ls', response: 'mystery_chapter7.odf  mystery_chapter8.odf  tv_season2_episode1.ogg', isPassword: false }
      ],
      responses: {
        success: 'Sempurna! Episode 1 terlihat di direktori vacation bersama dengan chapters 7 dan 8.',
        error: 'Perintah ls menampilkan semua file di direktori saat ini.',
        hint: 'Gunakan ls untuk melihat semua file di direktori vacation.'
      }
    },
    {
      stepNumber: 25,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Mari kembali ke direktori sebelumnya (season2) menggunakan perintah cd - yang akan menampilkan path yang dikunjungi.',
      expectedInputs: [
        { input: 'cd -', response: '/home/student/Videos/season2', isPassword: false }
      ],
      responses: {
        success: 'Bagus! Anda kembali ke direktori season2. Perintah cd - sangat berguna untuk navigasi.',
        error: 'cd - kembali ke direktori sebelumnya dan menampilkan path-nya.',
        hint: 'Gunakan cd - untuk kembali ke direktori sebelumnya.'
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
      instruction: 'Dari direktori season2, salin episode2 ke direktori vacation.',
      expectedInputs: [
        { input: 'cp *episode2.ogg ~/Documents/my_bestseller/vacation', response: 'File copied', isPassword: false }
      ],
      responses: {
        success: 'Excellent! Episode 2 juga berhasil disalin ke direktori vacation.',
        error: 'Pattern *episode2.ogg mencocokkan file episode2 di season2.',
        hint: 'Gunakan cp *episode2.ogg ~/Documents/my_bestseller/vacation untuk menyalin episode 2.'
      }
    },
    {
      stepNumber: 27,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Kembali lagi ke direktori vacation menggunakan cd - untuk memeriksa episode2.',
      expectedInputs: [
        { input: 'cd -', response: '/home/student/Documents/my_bestseller/vacation', isPassword: false }
      ],
      responses: {
        success: 'Bagus! Anda kembali ke direktori vacation.',
        error: 'cd - kembali ke direktori sebelumnya.',
        hint: 'Gunakan cd - untuk kembali ke direktori vacation.'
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
      instruction: 'Verifikasi bahwa kedua episode TV sudah ada di direktori vacation.',
      expectedInputs: [
        { input: 'ls', response: 'mystery_chapter7.odf  tv_season2_episode1.ogg\nmystery_chapter8.odf  tv_season2_episode2.ogg', isPassword: false }
      ],
      responses: {
        success: 'Sempurna! Kedua episode TV terlihat di direktori vacation.',
        error: 'Perintah ls menampilkan semua file di direktori saat ini.',
        hint: 'Gunakan ls untuk melihat semua file di direktori vacation.'
      }
    },
    {
      stepNumber: 29,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Mari kembali ke direktori my_bestseller untuk melanjutkan organisasi file.',
      expectedInputs: [
        { input: 'cd ~/Documents/my_bestseller', response: 'Directory changed', isPassword: false }
      ],
      responses: {
        success: 'Bagus! Anda kembali ke direktori my_bestseller.',
        error: 'Gunakan path absolut untuk memastikan navigasi yang benar.',
        hint: 'Gunakan cd ~/Documents/my_bestseller untuk kembali ke my_bestseller.'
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
      instruction: 'Salin chapters 5 dan 6 dari direktori chapters ke direktori changes menggunakan bracket pattern.',
      expectedInputs: [
        { input: 'cp chapters/mystery_chapter[56].odf changes', response: 'Files copied', isPassword: false }
      ],
      responses: {
        success: 'Excellent! Chapters 5 dan 6 berhasil disalin ke direktori changes.',
        error: 'Bracket pattern [56] mencocokkan character 5 atau 6.',
        hint: 'Gunakan cp chapters/mystery_chapter[56].odf changes untuk menyalin chapters 5 dan 6.'
      }
    },
    {
      stepNumber: 31,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Verifikasi isi direktori chapters untuk melihat chapters yang tersisa.',
      expectedInputs: [
        { input: 'ls chapters', response: 'mystery_chapter3.odf  mystery_chapter5.odf\nmystery_chapter4.odf  mystery_chapter6.odf', isPassword: false }
      ],
      responses: {
        success: 'Bagus! Chapters 3 dan 4 masih tersisa di direktori chapters.',
        error: 'Perintah ini menampilkan isi direktori chapters.',
        hint: 'Gunakan ls chapters untuk melihat file yang tersisa di chapters.'
      }
    },
    {
      stepNumber: 32,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Verifikasi bahwa chapters 5 dan 6 telah berhasil disalin ke direktori changes.',
      expectedInputs: [
        { input: 'ls changes', response: 'mystery_chapter5.odf  mystery_chapter6.odf', isPassword: false }
      ],
      responses: {
        success: 'Sempurna! Chapters 5 dan 6 terlihat di direktori changes.',
        error: 'Perintah ini menampilkan isi direktori changes.',
        hint: 'Gunakan ls changes untuk melihat file yang telah disalin.'
      }
    },
    {
      stepNumber: 33,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Mari pindah ke direktori changes untuk melakukan operasi selanjutnya.',
      expectedInputs: [
        { input: 'cd changes', response: 'Directory changed', isPassword: false }
      ],
      responses: {
        success: 'Bagus! Anda sekarang berada di direktori changes.',
        error: 'Gunakan cd changes untuk berpindah ke direktori changes.',
        hint: 'Gunakan cd changes untuk berpindah ke direktori changes.'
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
      instruction: 'Buat salinan chapter5 dengan menambahkan tanggal hari ini (format YYYY-MM-DD) pada nama file.',
      expectedInputs: [
        { input: 'cp mystery_chapter5.odf mystery_chapter5_$(date +%F).odf', response: 'File copied', isPassword: false }
      ],
      responses: {
        success: 'Excellent! File berhasil disalin dengan format tanggal YYYY-MM-DD.',
        error: 'Command substitution $(date +%F) menghasilkan tanggal dalam format YYYY-MM-DD.',
        hint: 'Gunakan cp mystery_chapter5.odf mystery_chapter5_$(date +%F).odf untuk menambahkan tanggal.'
      }
    },
    {
      stepNumber: 35,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Buat salinan chapter5 lagi dengan menambahkan timestamp epoch (detik sejak 1970) pada nama file.',
      expectedInputs: [
        { input: 'cp mystery_chapter5.odf mystery_chapter5_$(date +%s).odf', response: 'File copied', isPassword: false }
      ],
      responses: {
        success: 'Bagus! File berhasil disalin dengan timestamp epoch.',
        error: 'Command substitution $(date +%s) menghasilkan timestamp epoch.',
        hint: 'Gunakan cp mystery_chapter5.odf mystery_chapter5_$(date +%s).odf untuk menambahkan timestamp.'
      }
    },
    {
      stepNumber: 36,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'List semua file di direktori changes untuk melihat file asli dan kedua salinannya dengan timestamp.',
      expectedInputs: [
        { input: 'ls', response: 'mystery_chapter5_1646644424.odf  mystery_chapter5.odf\nmystery_chapter5_2022-03-07.odf  mystery_chapter6.odf', isPassword: false }
      ],
      responses: {
        success: 'Sempurna! Anda dapat melihat file asli dan kedua salinan dengan timestamp yang berbeda.',
        error: 'Perintah ls menampilkan semua file di direktori changes.',
        hint: 'Gunakan ls untuk melihat semua file dengan timestamp yang berbeda.'
      }
    },
    {
      stepNumber: 37,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Bersihkan direktori changes dengan menghapus semua file mystery (sebagai persiapan untuk menghapus direktori).',
      expectedInputs: [
        { input: 'rm mystery*', response: 'Files removed', isPassword: false }
      ],
      responses: {
        success: 'Bagus! Semua file mystery telah dihapus dari direktori changes.',
        error: 'Wildcard * mencocokkan semua karakter setelah mystery.',
        hint: 'Gunakan rm mystery* untuk menghapus semua file yang dimulai dengan mystery.'
      }
    },
    {
      stepNumber: 38,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Kembali ke direktori parent (my_bestseller) untuk melanjutkan.',
      expectedInputs: [
        { input: 'cd ..', response: 'Directory changed', isPassword: false }
      ],
      responses: {
        success: 'Bagus! Anda kembali ke direktori my_bestseller.',
        error: 'cd .. naik satu level ke direktori parent.',
        hint: 'Gunakan cd .. untuk kembali ke direktori parent.'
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
      instruction: 'Mari kita pelajari perbedaan antara rm dan rmdir. Coba hapus direktori changes dengan rm biasa (akan gagal karena changes adalah direktori).',
      expectedInputs: [
        { input: 'rm changes', response: 'rm: cannot remove \'changes\': Is a directory', isPassword: false }
      ],
      responses: {
        success: 'Tepat! rm gagal menghapus direktori karena kita perlu opsi -r untuk menghapus direktori.',
        error: 'rm tanpa opsi -r tidak dapat menghapus direktori.',
        hint: 'rm changes gagal karena changes adalah direktori, bukan file biasa.'
      }
    },
    {
      stepNumber: 40,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Sekarang hapus direktori changes yang sudah kosong menggunakan perintah rmdir.',
      expectedInputs: [
        { input: 'rmdir changes', response: 'Directory removed', isPassword: false }
      ],
      responses: {
        success: 'Excellent! Direktori changes berhasil dihapus menggunakan rmdir.',
        error: 'rmdir hanya dapat menghapus direktori kosong.',
        hint: 'Gunakan rmdir changes untuk menghapus direktori kosong.'
      }
    },
    {
      stepNumber: 41,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Verifikasi bahwa direktori changes telah dihapus dari struktur my_bestseller.',
      expectedInputs: [
        { input: 'ls', response: 'chapters  editor  vacation', isPassword: false }
      ],
      responses: {
        success: 'Bagus! Direktori changes telah hilang dari daftar, tersisa chapters, editor, dan vacation.',
        error: 'Perintah ini menampilkan direktori yang tersisa.',
        hint: 'Gunakan ls untuk melihat direktori yang tersisa setelah penghapusan changes.'
      }
    },
    {
      stepNumber: 42,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Mari kita hapus direktori vacation beserta seluruh isinya menggunakan rm -r (recursive removal).',
      expectedInputs: [
        { input: 'rm -r vacation', response: 'Directory removed', isPassword: false }
      ],
      responses: {
        success: 'Sempurna! Direktori vacation beserta isinya berhasil dihapus menggunakan rm -r.',
        error: 'Opsi -r memungkinkan penghapusan secara rekursif.',
        hint: 'Gunakan rm -r vacation untuk menghapus direktori beserta seluruh isinya.'
      }
    },
    {
      stepNumber: 43,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Verifikasi bahwa direktori vacation telah dihapus dan hanya tersisa chapters dan editor.',
      expectedInputs: [
        { input: 'ls', response: 'chapters  editor', isPassword: false }
      ],
      responses: {
        success: 'Excellent! Sekarang hanya tersisa direktori chapters dan editor.',
        error: 'Perintah ini menampilkan direktori yang tersisa.',
        hint: 'Gunakan ls untuk melihat direktori yang tersisa setelah penghapusan vacation.'
      }
    },
    {
      stepNumber: 44,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Mari buat direktori backup untuk menyimpan file penting. Buat direktori backups di dalam Documents.',
      expectedInputs: [
        { input: 'mkdir ~/Documents/backups', response: 'Directory created', isPassword: false }
      ],
      responses: {
        success: 'Bagus! Direktori backups berhasil dibuat untuk menyimpan file penting.',
        error: 'Buat direktori baru untuk backup file.',
        hint: 'Gunakan mkdir ~/Documents/backups untuk membuat direktori backup.'
      }
    },
    {
      stepNumber: 45,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Buat hard link untuk file season2_project_plan.odf dari direktori project_plans ke direktori backups dengan nama yang berbeda.',
      expectedInputs: [
        { input: 'ln ~/Documents/project_plans/season2_project_plan.odf ~/Documents/backups/season2_project_plan.odf.back', response: 'Hard link created', isPassword: false }
      ],
      responses: {
        success: 'Excellent! Hard link berhasil dibuat. File asli dan link memiliki link count 2.',
        error: 'Hard link membuat reference tambahan ke inode yang sama.',
        hint: 'Gunakan ln untuk membuat hard link antara file asli dan backup.'
      }
    },
    {
      stepNumber: 46,
      targetTerminal: 'serverb',
      interactionType: 'STANDARD_CLI',
      instruction: 'Verifikasi hard link dengan melihat link count 2 pada file season2_project_plan.odf menggunakan ls -lR.',
      expectedInputs: [
        { input: 'ls -lR ~/Documents/', response: '/home/student/Documents/:\ntotal 0\ndrwxr-xr-x. 2 student student 43 Mar  7 04:18 backups\n drwxr-xr-x. 4 student student 36 Mar  7 04:16 my_bestseller\n drwxr-xr-x. 2 student student 70 Mar  7 03:50 project_plans\n\n/home/student/Documents/backups:\ntotal 0\n-rw-r--r--. 2 student student 0 Mar  7 03:50 season2_project_plan.odf.back\n\n/home/student/Documents/project_plans:\n-rw-r--r--. 1 student student 0 Mar  7 03:50 season1_project_plan.odf\n-rw-r--r--. 2 student student 0 Mar  7 03:50 season2_project_plan.odf', isPassword: false }
      ],
      responses: {
        success: 'Sempurna! Hard link berhasil dibuat dengan link count 2. Ini adalah akhir dari tutorial pengelolaan file.',
        error: 'Link count 2 menunjukkan bahwa ada 2 reference ke inode yang sama.',
        hint: 'Gunakan ls -lR ~/Documents/ untuk melihat link count pada semua file.'
      }
    }
  ]
};

const seedManageFilesLearningScenario = async () => {
  try {
    console.log('🌱 Starting Manage Files Learning Scenario seeding...');

    // Check if scenario already exists
    const existingScenario = await ScenarioModel.findOne({ id: 'manage-files-learning' });
    if (existingScenario) {
      console.log('⚠️  Manage Files Learning Scenario already exists, skipping...');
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
      ...manageFilesLearningScenario,
      createdBy: adminUser._id
    });

    await scenario.save();
    console.log('✅ Manage Files Learning Scenario seeded successfully!');
    console.log(`📋 Scenario: ${scenario.name}`);
    console.log(`🔢 Steps: ${scenario.steps.length}`);
    console.log(`⏱️  Time Limit: ${scenario.timeLimit} minutes`);
    console.log(`🎯 Mode: ${scenario.mode}`);
    console.log(`📊 Difficulty: ${scenario.difficulty}`);

  } catch (error) {
    console.error('❌ Error seeding Manage Files Learning Scenario:', error);
    throw error;
  }
};

// Run seeder if called directly
if (require.main === module) {
  mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/rhcsa-simulator')
    .then(async () => {
      console.log('📱 Connected to MongoDB');
      await seedManageFilesLearningScenario();
      console.log('🏁 Seeding completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Database connection error:', error);
      process.exit(1);
    });
}

export { seedManageFilesLearningScenario, manageFilesLearningScenario };
