@echo off
pushd "%~dp0"
Ikemen_GO.exe -p1 prototype -p1.color 1 -p2 prototype_b -p2.color 4 -s stages/stage0.def -time 99 -rounds 2
popd
