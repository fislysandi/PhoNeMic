import 'package:flutter/material.dart';

void main() {
  runApp(const PhonemicApp());
}

class PhonemicApp extends StatelessWidget {
  const PhonemicApp({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Phonemic',
      home: Scaffold(
        appBar: AppBar(title: const Text('Phonemic')),
        body: const Center(child: Text('Loading...')),
      ),
    );
  }
}
