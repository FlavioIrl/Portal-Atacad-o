<!DOCTYPE html>
<html lang="pt-br">


<head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<title>Portal Dourados</title>
	<link rel="stylesheet" href="./src/main.css">
	<link rel="stylesheet" href="./src/sectionRamais.css">
	<link rel="stylesheet" href="./src/sectionServicos.css">
	<link rel="icon" type="image/png" href="icones/logo.png">

	<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">


	<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css" />

	<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>

<body>
	<header>
		<div class="linhaLaranja"></div>
		<div class="linhaVerde"></div>

		<div class="headerItens">
			<button onclick="mudarConteudo('inicio')" class="btnAtacadao">
				<img class="logoAtacadao" src="./src/utils/images/LogoAtacadao.png" alt="Logo Atacadão">

			</button>

			<nav class="menuPrincipal animate__animated animate__fadeInRight">
				<a onclick="mudarConteudo('inicio')" class="menuLink">
					<i class="fa-solid fa-house"></i> Início
				</a>
				<a onclick="mudarConteudo('ramais')" class="menuLink">
					<i class="fa-solid fa-phone"></i> Ramais
				</a>
				<a onclick="mudarConteudo('cpd')" class="menuLink">
					<i class="fa-solid fa-desktop"></i> CPD
				</a>

				<div class="dropdown-setores">
					<a class="menuLink dropdown-toggle" onclick="toggleDropdown()">
						<i class="fa-solid fa-building"></i> Setores
						<i class="fa-solid fa-chevron-down seta"></i>
					</a>

					<div id="menuSetores" class="dropdown-content ">
						<a onclick="mudarConteudo('administrativo')" class="dropLink">Administrativo</a>
						<a onclick="mudarConteudo('recebimento')" class="dropLink">Recebimento</a>
						<a onclick="mudarConteudo('frente_de_caixa')" class="dropLink">Frente de Caixa</a>
						<a onclick="mudarConteudo('prevencao')" class="dropLink">Prevenção</a>
						<a onclick="mudarConteudo('rh')" class="dropLink">RH</a>
					</div>
				</div>
			</nav>
		</div>
	</header>

	<div class="conteudoSite ">

		<!-- Sidebar -->
		<aside class="sidebar is-collapsed" id="sidebar">
			<button class="sidebar-toggle" id="sidebarToggle" aria-label="Expandir/recolher menu">
				<i class="fa fa-bars"></i>
			</button>
			<nav class="sidebar-menu">
				<div class="container" style="display: block; margin-bottom: 100px;">

					<div class="containerPesquisa">
						<i class="fa-solid fa-magnifying-glass pesquisa-icone" id="iconePesquisa"></i>
						<input type="text" id="barraPesquisa" class="inputPesquisa form-control mt-3"
							placeholder="Pesquisar sistemas..." onkeyup="buscarLinks(event)">

						<div id="resultadosPesquisa" class="list-group mt-2"
							style="position:absolute;z-index:6;width:100%;top: 45px;">
						</div>
					</div>
				</div>
				<!-- <a class="espaco-teste">
				</a> -->
				<a class="sidebar-item" onclick="mudarConteudo('inicio')">
					<i class="fa-solid fa-house"></i>
					<span class="sidebar-text">Início</span>
				</a>
				<a class="sidebar-item" onclick="mudarConteudo('ramais')">
					<i class="fa-solid fa-phone"></i>
					<span class="sidebar-text">Ramais</span>
				</a>
				<a class="sidebar-item" onclick="mudarConteudo('cpd')">
					<i class="fa-solid fa-desktop"></i>
					<span class="sidebar-text">CPD</span>
				</a>
				<a class="sidebar-item" onclick="mudarConteudo('administrativo')">
					<i class="fa-solid fa-user-tie"></i>
					<span class="sidebar-text">Administrativo</span>
				</a>
				<a class="sidebar-item" onclick="mudarConteudo('recebimento')">
					<i class="fa-solid fa-truck"></i>
					<span class="sidebar-text">Recebimento</span>
				</a>
				<a class="sidebar-item" onclick="mudarConteudo('frente_de_caixa')">
					<i class="fa-solid fa-cash-register"></i>
					<span class="sidebar-text">Frente de Caixa</span>
				</a>
				<a class="sidebar-item" onclick="mudarConteudo('prevencao')">
					<i class="fa-solid fa-shield-halved"></i>
					<span class="sidebar-text">Prevenção</span>
				</a>
				<a class="sidebar-item" onclick="mudarConteudo('rh')">
					<i class="fa-solid fa-users"></i>
					<span class="sidebar-text">RH</span>
				</a>
			</nav>
		</aside>
		<div class="conteudoPrincipal ">
			<?php include './src/sections/sectionInicio.php'; ?>
			<?php include './src/sections/sectionCpd.php'; ?>
			<?php include './src/sections/sectionAdministrativo.php'; ?>
			<?php include './src/sections/sectionRh.php'; ?>
			<?php include './src/sections/sectionPrevencao.php'; ?>
			<?php include './src/sections/sectionFrenteDeCaixa.php'; ?>
			<?php include './src/sections/sectionRecebimento.php'; ?>
			<?php include './src/sections/sectionRamais.php'; ?>

		</div>
	</div>

	<footer>
		<img src="./src/utils/images/logoFooter.png" class="logoFooter" alt="">
		<p class="footerDescricao">Filial 007 Dourados - Av. Marcelino Pires, Nº 4822 Vila Industrial CEP: 79840-630
			<br> Dourados - MS <br>
			Telefone: (67) 3411-4424 <br> (67) 3411-4425
			CNPJ: 75.315.333/0007-02
		</p>
		<p class="footerCreditos">
			Equipe T.I Dourados - 2025<br>
			Programação: Flávio Irala - Design: Alan do Nascimento
		</p>
	</footer>
	<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
	<script src="./script.js"></script>
</body>

</html>