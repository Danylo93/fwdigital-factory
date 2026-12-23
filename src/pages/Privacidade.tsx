import { Link } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import Footer from "@/components/Footer";
import fwLogo from "@/assets/fw-logo.png";

const ATUALIZADO_EM = "22 de dezembro de 2026";
const EMAIL = "contato@agenciafwdigital.com.br";

type SecaoProps = { titulo: string; children: React.ReactNode };

const Secao = ({ titulo, children }: SecaoProps) => (
  <section className="mt-12 first:mt-0">
    <h2 className="font-heading text-xl uppercase tracking-tight text-foreground sm:text-2xl">
      {titulo}
    </h2>
    <div className="mt-4 space-y-4 text-body-md leading-relaxed text-muted-foreground">
      {children}
    </div>
  </section>
);

const Privacidade = () => {
  useEffect(() => {
    document.title = "Política de Privacidade · Agência FW Digital";
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <header className="border-b border-border/60">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-6 py-5">
          <Link to="/" className="flex items-center gap-3">
            <img src={fwLogo} alt="Agência FW Digital" className="h-9 w-auto" />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar para o início
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl px-6 pb-24 pt-16">

        <h1 className="font-heading text-3xl uppercase tracking-tight text-foreground sm:text-4xl">
          Política de Privacidade
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Última atualização: {ATUALIZADO_EM}
        </p>

        <div className="mt-12">
          <Secao titulo="1. Quem é responsável pelos seus dados">
            <p>
              Esta política explica como a <strong className="text-foreground">Agência FW Digital</strong>{" "}
              coleta, usa, compartilha e protege os dados pessoais de quem visita o site{" "}
              <strong className="text-foreground">agenciafwdigital.com.br</strong> ou entra em contato
              com a gente.
            </p>
            <p>
              Controlador dos dados: Agência FW Digital, inscrita no CNPJ{" "}
              <strong className="text-foreground">[INSERIR CNPJ]</strong>, com sede em{" "}
              <strong className="text-foreground">[INSERIR endereço completo]</strong>, São Paulo, SP.
            </p>
            <p>
              Encarregado pelo tratamento de dados pessoais (DPO):{" "}
              <strong className="text-foreground">[INSERIR nome do encarregado]</strong>, pelo e-mail{" "}
              <a href={`mailto:${EMAIL}`} className="text-primary hover:underline">{EMAIL}</a>.
            </p>
          </Secao>

          <Secao titulo="2. Quais dados coletamos">
            <p className="text-foreground">Dados que você nos entrega</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-foreground">No formulário de contato do site:</strong> nome,
                e-mail, telefone, o serviço que você procura, a faixa de orçamento e a mensagem que
                você escrever.
              </li>
              <li>
                <strong className="text-foreground">Nos formulários dos nossos anúncios</strong> no
                Facebook e no Instagram: nome, e-mail e telefone, preenchidos dentro da própria rede.
              </li>
              <li>
                <strong className="text-foreground">No WhatsApp:</strong> o seu número e o conteúdo da
                conversa, quando você fala com a gente por lá.
              </li>
            </ul>

            <p className="pt-2 text-foreground">Dados coletados automaticamente</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Endereço IP, tipo de dispositivo, navegador e sistema operacional.
              </li>
              <li>
                Páginas que você visitou, tempo de permanência e de onde você veio (anúncio, busca ou
                link direto).
              </li>
              <li>
                Identificadores de cookies e tecnologias parecidas, descritos no item 5.
              </li>
            </ul>
            <p>
              Não pedimos nem usamos dados sensíveis (origem racial, convicção religiosa, opinião
              política, saúde, biometria) e não pedimos dados financeiros pelo site.
            </p>
          </Secao>

          <Secao titulo="3. Para que usamos esses dados">
            <ul className="list-disc space-y-2 pl-5">
              <li>Responder ao seu contato e marcar a consultoria.</li>
              <li>Montar e enviar propostas e orçamentos.</li>
              <li>Prestar os serviços contratados e dar suporte.</li>
              <li>Medir o resultado dos nossos anúncios e entender quais trazem clientes.</li>
              <li>Melhorar o site, os serviços e o atendimento.</li>
              <li>Cumprir obrigações legais e fiscais.</li>
            </ul>
            <p>
              Não vendemos os seus dados pessoais e não os repassamos para terceiros usarem na
              publicidade deles.
            </p>
          </Secao>

          <Secao titulo="4. Com que base legal tratamos">
            <p>
              Tratamos dados pessoais com apoio na Lei Geral de Proteção de Dados (Lei 13.709/2018),
              nas seguintes hipóteses:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-foreground">Consentimento</strong> (art. 7º, I), quando você
                preenche um formulário ou aceita os cookies de medição.
              </li>
              <li>
                <strong className="text-foreground">Passos antes do contrato</strong> (art. 7º, V),
                para preparar orçamento e proposta a seu pedido.
              </li>
              <li>
                <strong className="text-foreground">Execução de contrato</strong> (art. 7º, V), quando
                você já é cliente.
              </li>
              <li>
                <strong className="text-foreground">Legítimo interesse</strong> (art. 7º, IX), para
                segurança do site e medição de audiência, sempre sem exagero e sem ferir os seus
                direitos.
              </li>
              <li>
                <strong className="text-foreground">Obrigação legal</strong> (art. 7º, II), para
                guardar o que a lei manda guardar.
              </li>
            </ul>
          </Secao>

          <Secao titulo="5. Cookies e ferramentas de terceiros">
            <p>
              O site usa cookies e tecnologias de medição, inclusive de terceiros. São estas:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border/60 text-left text-foreground">
                    <th className="py-3 pr-4 font-heading font-semibold">Ferramenta</th>
                    <th className="py-3 pr-4 font-heading font-semibold">Quem é</th>
                    <th className="py-3 font-heading font-semibold">Para quê</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border/40">
                    <td className="py-3 pr-4 align-top text-foreground">Meta Pixel</td>
                    <td className="py-3 pr-4 align-top">Meta (Facebook, Instagram)</td>
                    <td className="py-3 align-top">
                      Medir o resultado dos anúncios e mostrar anúncios para quem já visitou o site.
                    </td>
                  </tr>
                  <tr className="border-b border-border/40">
                    <td className="py-3 pr-4 align-top text-foreground">Google Ads</td>
                    <td className="py-3 pr-4 align-top">Google</td>
                    <td className="py-3 align-top">
                      Medir conversões vindas dos anúncios do Google.
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 align-top text-foreground">Google Tag Manager</td>
                    <td className="py-3 pr-4 align-top">Google</td>
                    <td className="py-3 align-top">
                      Organizar e disparar as etiquetas de medição acima.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Você pode bloquear ou apagar cookies nas configurações do seu navegador. Bloqueando os
              cookies de medição, o site continua funcionando; o que muda é a nossa capacidade de
              saber de onde veio a visita.
            </p>
          </Secao>

          <Secao titulo="6. Com quem compartilhamos">
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-foreground">Meta e Google</strong>, pelas ferramentas de
                medição e anúncio descritas acima.
              </li>
              <li>
                <strong className="text-foreground">Provedores de hospedagem e de e-mail</strong>, que
                mantêm o site no ar e as mensagens funcionando.
              </li>
              <li>
                <strong className="text-foreground">Autoridades públicas</strong>, quando houver
                ordem legal ou judicial.
              </li>
            </ul>
            <p>
              Esses parceiros só podem usar os dados para o que a gente contratou, e respondem pelas
              próprias políticas de privacidade.
            </p>
          </Secao>

          <Secao titulo="7. Transferência para fora do Brasil">
            <p>
              Meta, Google e os serviços de hospedagem mantêm servidores em outros países. Isso
              significa que parte dos seus dados pode ser tratada fora do Brasil, com as salvaguardas
              previstas no art. 33 da LGPD.
            </p>
          </Secao>

          <Secao titulo="8. Por quanto tempo guardamos">
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-foreground">Contatos que não viraram cliente:</strong> até 2
                anos a partir do último contato.
              </li>
              <li>
                <strong className="text-foreground">Dados de cliente:</strong> enquanto durar o
                contrato e pelo prazo que a lei exigir depois dele, inclusive o prazo fiscal.
              </li>
              <li>
                <strong className="text-foreground">Dados de navegação:</strong> conforme o prazo de
                cada cookie e as regras de Meta e Google.
              </li>
            </ul>
            <p>Passado o prazo, os dados são apagados ou anonimizados.</p>
          </Secao>

          <Secao titulo="9. Os seus direitos">
            <p>
              Pelo art. 18 da LGPD, você pode pedir a qualquer momento:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Confirmação de que tratamos dados seus, e acesso a eles.</li>
              <li>Correção de dado incompleto, desatualizado ou errado.</li>
              <li>Anonimização, bloqueio ou eliminação de dado desnecessário ou excessivo.</li>
              <li>Portabilidade para outro fornecedor.</li>
              <li>Eliminação dos dados tratados com o seu consentimento.</li>
              <li>Informação sobre com quem compartilhamos os seus dados.</li>
              <li>Revogação do consentimento.</li>
            </ul>
            <p>
              Para exercer qualquer um deles, escreva para{" "}
              <a href={`mailto:${EMAIL}`} className="text-primary hover:underline">{EMAIL}</a>.
              Respondemos em até 15 dias.
            </p>
          </Secao>

          <Secao titulo="10. Segurança">
            <p>
              Usamos medidas técnicas e administrativas para proteger os seus dados, como conexão
              criptografada (HTTPS) e acesso restrito a quem precisa trabalhar com eles. Nenhum
              sistema é totalmente imune, mas, se acontecer um incidente que possa trazer risco
              relevante a você, avisamos você e a Autoridade Nacional de Proteção de Dados.
            </p>
          </Secao>

          <Secao titulo="11. Crianças e adolescentes">
            <p>
              Os nossos serviços são dirigidos a empresas e profissionais, e o site não é feito para
              menores de 18 anos. Não coletamos dados de crianças e adolescentes de propósito. Se
              isso acontecer por engano, escreva para a gente que apagamos.
            </p>
          </Secao>

          <Secao titulo="12. Mudanças nesta política">
            <p>
              Esta política pode mudar quando mudarem os nossos serviços ou a lei. A data no topo
              sempre mostra a última alteração. Mudança relevante é avisada no site.
            </p>
          </Secao>

          <Secao titulo="13. Como falar com a gente">
            <p>
              Dúvida sobre esta política ou sobre os seus dados:{" "}
              <a href={`mailto:${EMAIL}`} className="text-primary hover:underline">{EMAIL}</a>.
            </p>
            <p>
              Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD), em{" "}
              <a
                href="https://www.gov.br/anpd"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                gov.br/anpd
              </a>
              .
            </p>
          </Secao>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Privacidade;
