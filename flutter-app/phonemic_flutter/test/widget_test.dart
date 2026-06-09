import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:phonemic_flutter/main.dart';

void main() {
  testWidgets('Phonemic app renders home screen', (WidgetTester tester) async {
    await tester.pumpWidget(const PhonemicApp());

    // Verify the app title is shown
    expect(find.text('Phonemic'), findsWidgets);

    // Transport selector should be visible
    expect(find.text('Transport'), findsOneWidget);

    // Connection status should be visible
    expect(find.text('Not Connected'), findsOneWidget);
  });
}
