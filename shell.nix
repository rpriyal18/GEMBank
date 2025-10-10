
{ pkgs ? import <nixpkgs> {} }:

let
  devEnv = import ./.idx/dev.nix { pkgs = pkgs; };
in
pkgs.mkShell {
  buildInputs = devEnv.packages;
}
