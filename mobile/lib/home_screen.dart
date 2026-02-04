import 'package:flutter/material.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF3D3D3D),
      body: SafeArea(
        top: false,
        child: Stack(
          children: [
            Column(
              children: [
                _buildHeader(),
                Expanded(
                  child: _buildRegisterList(),
                ),
                // Spacer for the bottom bar area
                const SizedBox(height: 100),
              ],
            ),
            Positioned(
              bottom: 0,
              left: 0,
              right: 0,
              child: _buildFooterNavBar(),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildHeader() {
    return Container(
      padding: const EdgeInsets.only(top: 32, left: 20, right: 74),
      color: const Color(0xFFB640B2),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Padding(
                padding: EdgeInsets.only(left: 30.0),
                child: Text(
                  'Ponto',
                  style: TextStyle(
                    color: Colors.white,
                    fontSize: 20,
                    fontFamily: 'Inter',
                    fontWeight: FontWeight.w500,
                  ),
                ),
              ),
              const SizedBox(height: 13),
              Container(
                width: 150, // Approximate width from Figma (186px scaled)
                height: 7,
                color: const Color(0xFFD9D9D9),
              ),
            ],
          ),
          const Text(
            'Mapa',
            style: TextStyle(
              color: Colors.white,
              fontSize: 20,
              fontFamily: 'Inter',
              fontWeight: FontWeight.w500,
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildRegisterList() {
    // Mock data based on the Figma screenshot
    final registers = [
      {'time': '03/02/2026 - 11:30', 'status': 'ok'},
      {'time': '03/02/2026 - 12:00', 'status': 'ok'},
      {'time': '03/02/2026 - 12:30', 'status': 'ok'},
      {'time': '03/02/2026 - 13:00', 'status': 'grey'},
    ];

    return ListView.builder(
      padding: const EdgeInsets.only(top: 20, left: 20, right: 20, bottom: 120),
      itemCount: registers.length,
      itemBuilder: (context, index) {
        final item = registers[index];
        return Container(
          margin: const EdgeInsets.only(bottom: 17),
          padding: const EdgeInsets.all(12),
          decoration: BoxDecoration(
            color: const Color(0xFFD9D9D9),
            borderRadius: BorderRadius.circular(34),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Placeholder for Map Image
              Container(
                height: 127,
                decoration: BoxDecoration(
                  color: Colors.grey[300],
                  borderRadius: BorderRadius.circular(28),
                  image: const DecorationImage(
                    image: NetworkImage('https://via.placeholder.com/300x150.png?text=Map+Placeholder'),
                    fit: BoxFit.cover,
                  ),
                ),
              ),
              const SizedBox(height: 7),
              Padding(
                padding: const EdgeInsets.only(left: 13.0, right: 13.0),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text(
                      item['time']!,
                      style: const TextStyle(
                        fontSize: 20,
                        color: Color(0xFF3D3D3D),
                        fontFamily: 'Inter',
                      ),
                    ),
                    Container(
                      width: 24,
                      height: 24,
                      decoration: BoxDecoration(
                        color: item['status'] == 'ok' ? Colors.green : Colors.grey,
                        borderRadius: BorderRadius.circular(4),
                      ),
                      child: const Icon(
                        Icons.check,
                        color: Colors.white,
                        size: 18,
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        );
      },
    );
  }

  Widget _buildFooterNavBar() {
    return Container(
      height: 94,
      color: const Color(0xFFE8E8E8),
      child: Stack(
        clipBehavior: Clip.none,
        alignment: Alignment.center,
        children: [
          // Timer background bar
          Positioned(
            bottom: 18,
            left: 12,
            child: Container(
              width: 300,
              height: 42,
              padding: const EdgeInsets.only(left: 39, right: 100),
              decoration: BoxDecoration(
                color: const Color(0xFFC9C9C9),
                borderRadius: BorderRadius.circular(41),
              ),
              alignment: Alignment.centerLeft,
              child: const Text(
                '00:00',
                style: TextStyle(
                  fontSize: 32,
                  color: Color(0x96000000),
                  fontFamily: 'Inter',
                ),
              ),
            ),
          ),
          
          // Saida button
          Positioned(
            top: 0,
            left: 0,
            width: 145,
            height: 30,
            child: Stack(
              alignment: Alignment.center,
              children: [
                Container(
                  width: 92,
                  height: 21,
                  decoration: BoxDecoration(
                    color: const Color(0xFFC30202),
                    borderRadius: BorderRadius.circular(38),
                  ),
                ),
                const Text(
                  'saida',
                  style: TextStyle(
                    color: Colors.white,
                    fontSize: 20,
                    fontFamily: 'Inter',
                  ),
                ),
              ],
            ),
          ),

          // Pausa button
          Positioned(
            top: 0,
            left: 105,
            width: 210,
            height: 30,
            child: Stack(
              alignment: Alignment.center,
              children: [
                Container(
                  width: 159,
                  height: 20,
                  decoration: BoxDecoration(
                    color: const Color(0xFFCBA320),
                    borderRadius: BorderRadius.circular(38),
                  ),
                ),
                const Text(
                  'pausa 01 hora',
                  style: TextStyle(
                    color: Colors.white,
                    fontSize: 20,
                    fontFamily: 'Inter',
                  ),
                ),
              ],
            ),
          ),

          // Floating Action Button (+)
          Positioned(
            bottom: 16,
            right: 21,
            child: Container(
              width: 50,
              height: 50,
              decoration: BoxDecoration(
                color: const Color(0xFFB640B2),
                shape: BoxShape.circle,
                boxShadow: [
                  BoxShadow(
                    color: Colors.black.withOpacity(0.25),
                    offset: const Offset(0, 4),
                    blurRadius: 4,
                  ),
                ],
              ),
              child: const Icon(
                Icons.add,
                color: Colors.white,
                size: 32,   
              ),
            ),
          ),
        ],
      ),
    );
  }
}