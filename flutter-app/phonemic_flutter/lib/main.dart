import 'package:flutter/material.dart';
import 'package:miniav_flutter/miniav_flutter.dart';

import 'screens/home_screen.dart';

void main() {
  runApp(const MiniAVBinding(child: PhonemicApp()));
}

/// Phonemic — turn your Android phone into a Linux microphone (and webcam).
///
/// Dark-themed Material 3 app with pink seed color.
class PhonemicApp extends StatelessWidget {
  const PhonemicApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Phonemic',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        brightness: Brightness.dark,
        colorScheme: ColorScheme.fromSeed(
          seedColor: Colors.pink,
          brightness: Brightness.dark,
        ),
        useMaterial3: true,
        scaffoldBackgroundColor: const Color(0xFF1E1E2E),
        cardTheme: const CardThemeData(
          color: Color(0xFF2D2D3F),
          elevation: 4,
        ),
        appBarTheme: const AppBarTheme(
          backgroundColor: Color(0xFF1E1E2E),
          elevation: 0,
        ),
        inputDecorationTheme: InputDecorationTheme(
          filled: true,
          fillColor: const Color(0xFF2D2D3F),
          border: OutlineInputBorder(
            borderRadius: BorderRadius.circular(12),
            borderSide: BorderSide.none,
          ),
          enabledBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(12),
            borderSide: BorderSide.none,
          ),
          focusedBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(12),
            borderSide: const BorderSide(color: Colors.pink, width: 2),
          ),
        ),
      ),
      home: const HomeScreen(),
    );
  }
}
