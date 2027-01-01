# Impacto semántico del código

Relaciones resueltas por Roslyn, usos, escrituras y llamadas directas.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Buscar un símbolo
El índice combina Roslyn y declaraciones AST. La vinculación usa código, parámetros MSBuild evaluados, referencias NuGet restauradas y fuentes generadas existentes (perfil predeterminado). La compilación reconstruida en lectura no ejecuta analizadores ni generadores; conserva diagnósticos. Una relación no prueba ejecución dinámica.

See structured index: index/knowledge.sqlite

## Búsqueda para IA
En el paquete V3, `python impact.py RollLoot --depth 2` recupera relaciones entrantes/salientes y pruebas candidatas. Distinguir destino en fuente y ensamblado unido por ID documental. Destinos sin unión quedan en la base. Llamadas dinámicas, reflexión y otros perfiles requieren verificación.

## Pinned sources
- [AGENTS.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/AGENTS.md#L1)
- [Directory.Build.props:16](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Directory.Build.props#L16)
