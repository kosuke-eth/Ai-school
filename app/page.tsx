"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  CheckCircle,
  Users,
  BookOpen,
  Award,
  MessageSquare,
  Star,
  ArrowRight,
  Brain,
  Target,
  TrendingUp,
  Menu,
} from "lucide-react"
import { useState } from "react"

export default function CAIOLandingPage() {
  const [activeTab, setActiveTab] = useState("caio")

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Brain className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold font-montserrat">AI戦略大学</span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">
              CAIOとは
            </a>
            <a href="#curriculum" className="text-sm font-medium hover:text-primary transition-colors">
              カリキュラム
            </a>
            <a href="#testimonials" className="text-sm font-medium hover:text-primary transition-colors">
              受講生の声
            </a>
            <a href="#pricing" className="text-sm font-medium hover:text-primary transition-colors">
              料金プラン
            </a>
            <a href="#faq" className="text-sm font-medium hover:text-primary transition-colors">
              FAQ
            </a>
          </nav>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" className="hidden md:inline-flex bg-transparent">
              お問い合わせ
            </Button>
            <Button variant="ghost" size="sm" className="md:hidden">
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Section 1: ファーストビュー */}
      <section className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-700 relative overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <Badge className="mb-6 bg-white/30 text-white border-white/40 backdrop-blur-sm text-xl px-6 py-3 font-bold">
            CAIO育成プログラム
          </Badge>
          <h1 className="text-5xl md:text-7xl font-black font-montserrat mb-6 leading-tight text-white drop-shadow-2xl stroke-2 stroke-blue-900">
            AIを「知っている」から、
            <br />
            <span className="text-yellow-300 drop-shadow-2xl stroke-2 stroke-yellow-600">「戦略を指揮できる」</span>
            人材へ。
          </h1>
          <p className="text-xl md:text-2xl text-white/95 mb-8 max-w-3xl mx-auto font-open-sans drop-shadow-lg font-semibold">
            6ヶ月で創る、あなたの市場価値を証明するAI戦略ポートフォリオ。
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-10 max-w-4xl mx-auto">
            <div className="bg-white rounded-full p-6 shadow-lg">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2 font-montserrat">資料作成の</div>
                <div className="text-4xl font-black text-primary font-montserrat">効率化</div>
              </div>
            </div>
            <div className="bg-white rounded-full p-6 shadow-lg">
              <div className="text-center">
                <div className="text-xl font-medium text-foreground mb-1 font-montserrat">ルーティン</div>
                <div className="text-xl font-medium text-foreground mb-1 font-montserrat">ワークの時間</div>
                <div className="text-6xl font-black text-primary font-montserrat">70%</div>
                <div className="text-xl font-medium text-foreground font-montserrat">削減</div>
              </div>
            </div>
            <div className="bg-white rounded-full p-6 shadow-lg">
              <div className="text-center">
                <div className="text-3xl font-medium text-foreground mb-2 font-montserrat">アイデアの</div>
                <div className="text-3xl font-bold text-primary mb-1 font-montserrat">質&量</div>
                <div className="text-xl font-medium text-foreground font-montserrat">劇的改善</div>
              </div>
            </div>
          </div>

          <Button size="lg" className="text-xl px-10 py-6 bg-white text-primary hover:bg-white/90 shadow-2xl font-bold">
            まずは無料でキャリア相談
            <ArrowRight className="ml-2 h-6 w-6" />
          </Button>
          <p className="text-lg text-white/90 mt-4 drop-shadow-sm font-semibold">
            あなたのAIキャリアプランを診断します
          </p>
        </div>
      </section>

      {/* Section 1.5: CAIO explanation section */}
      <section className="py-16 bg-background" id="about">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold font-montserrat mb-8">CAIO（最高AI責任者）とは？</h2>
            <p className="text-lg text-muted-foreground mb-8 font-open-sans">
              Chief AI Officer（CAIO）は、企業のAI戦略を統括し、AI技術とビジネスの架け橋となる経営幹部です。
            </p>

            <div className="mb-12 p-6 bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg border border-primary/20">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="flex-shrink-0">
                  <img
                    src="/images/government-caio-news-full.png"
                    alt="総務省がCAIO設置を推進するニュース"
                    className="w-full md:w-80 h-48 object-cover rounded-lg shadow-lg"
                  />
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge className="bg-red-100 text-red-800 border-red-200">最新ニュース</Badge>
                    <span className="text-sm text-muted-foreground">2025年8月17日</span>
                  </div>
                  <h3 className="text-xl font-bold font-montserrat mb-3 text-foreground">
                    総務省が地方自治体に「最高AI責任者」設置を推進
                  </h3>
                  <p className="text-sm text-muted-foreground font-open-sans mb-4 leading-relaxed">
                    総務省は地方自治体向けに生成AI（人工知能）の利用手引を作成し、生成AIの活用推進や管理を担う最高AI責任者（CAIO）を各自治体に置き、専門知識をもってCAIOの判断を助ける補佐官の設置を求めています。
                  </p>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium text-primary">政府レベルでCAIOの重要性が認識されています</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 text-left">
              <Card className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-primary/10 rounded-lg flex-shrink-0">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-montserrat mb-3">CAIOの主な役割</h3>
                    <ul className="space-y-2 font-open-sans text-muted-foreground">
                      <li>• AI戦略の策定と実行</li>
                      <li>• 全社的なAI推進の統括</li>
                      <li>• AIガバナンスの構築</li>
                      <li>• AI人材の育成と組織変革</li>
                      <li>• 投資対効果の評価と管理</li>
                    </ul>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-primary/10 rounded-lg flex-shrink-0">
                    <TrendingUp className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-montserrat mb-3">なぜ今CAIOが必要なのか</h3>
                    <ul className="space-y-2 font-open-sans text-muted-foreground">
                      <li>• AI技術の急速な進歩と普及</li>
                      <li>• 競争優位性確保の必要性</li>
                      <li>• 部門横断的な推進体制の構築</li>
                      <li>• リスク管理とコンプライアンス</li>
                      <li>• 持続可能なAI活用の実現</li>
                    </ul>
                  </div>
                </div>
              </Card>
            </div>

            <div className="mt-8 p-6 bg-primary/5 rounded-lg">
              <p className="text-lg font-open-sans text-foreground">
                <strong className="font-montserrat">CAIOは単なる技術者ではありません。</strong>
                <br />
                経営視点と技術的知見を併せ持ち、企業のAI変革を体系的に主導できる戦略的リーダーです。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: 悩み・共感 */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold font-montserrat mb-8">
              AI時代、こんなキャリアの行き詰まりを感じていませんか？
            </h2>

            <div className="grid md:grid-cols-2 gap-6 text-left mb-10">
              {[
                "AIの重要性はわかるが、何から学べばビジネスに活かせるか分からない",
                "エンジニアではない自分に、AIで価値を発揮できるか不安だ",
                "今のスキルのままでは、5年後、10年後のキャリアが描けない",
                "DX推進を任されたが、具体的にどう会社を動かせばいいか分からない",
                "AI関連のポジションに転職したいが、実績として示せるものがない",
              ].map((concern, index) => (
                <div key={index} className="flex items-start space-x-3 p-4 bg-background rounded-lg">
                  <div className="w-5 h-5 border-2 border-muted-foreground rounded mt-0.5 flex-shrink-0"></div>
                  <span className="text-foreground font-open-sans">{concern}</span>
                </div>
              ))}
            </div>

            <div className="bg-primary text-primary-foreground p-6 rounded-lg">
              <h3 className="text-xl font-bold font-montserrat mb-2">その行き詰まり、戦略的AIスキルで打開できます。</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2.5: 学ぶことで得られる3つのメリット */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold font-montserrat mb-4">学ぶことで得られる3つのメリット</h2>
            <p className="text-lg text-muted-foreground font-open-sans">AI戦略スキルがあなたのキャリアを劇的に変える</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
            <Card className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-montserrat mb-3">転職・キャリアアップ</h3>
              <p className="text-muted-foreground font-open-sans mb-4">
                AI戦略スキルと修了証を武器に、大手企業やコンサルファームへの転職が可能。年収アップと理想のポジション獲得を実現。
              </p>
              <Badge variant="secondary" className="text-xs">
                履歴書・職務経歴書に記載可能
              </Badge>
            </Card>

            <Card className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-montserrat mb-3">独立・起業</h3>
              <p className="text-muted-foreground font-open-sans mb-4">
                AIコンサルタントとして独立開業。企業のAI導入支援で高単価案件を獲得し、自由な働き方と安定収入を両立。
              </p>
              <Badge variant="secondary" className="text-xs">
                実績証明として活用可能
              </Badge>
            </Card>

            <Card className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-montserrat mb-3">社内昇進・新部署立ち上げ</h3>
              <p className="text-muted-foreground font-open-sans mb-4">
                現職でAI推進リーダーとして活躍。新部署の責任者や管理職への昇進、重要プロジェクトの主導権を獲得。
              </p>
              <Badge variant="secondary" className="text-xs">
                社内提案資料として活用
              </Badge>
            </Card>
          </div>

          <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg p-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold font-montserrat mb-4">目指せるAI関連職種と年収レンジ</h3>
              <p className="text-muted-foreground font-open-sans">修了証とポートフォリオで挑戦できる高収入ポジション</p>
            </div>

            <div className="mb-8">
              <img
                src="/images/ai-career-positions.png"
                alt="AI関連職種と年収レンジ"
                className="w-full max-w-5xl mx-auto rounded-lg shadow-lg"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6 text-sm">
              <div className="bg-white/50 rounded-lg p-4">
                <h4 className="font-bold font-montserrat mb-2 text-primary">技術系ポジション</h4>
                <ul className="space-y-1 font-open-sans text-muted-foreground">
                  <li>• AIエンジニア（年収800万円〜1500万円）</li>
                  <li>• 機械学習エンジニア（年収900万円〜1800万円）</li>
                  <li>• データサイエンティスト（年収700万円〜1400万円）</li>
                  <li>• AI研究開発（年収1000万円〜2000万円）</li>
                </ul>
              </div>
              <div className="bg-white/50 rounded-lg p-4">
                <h4 className="font-bold font-montserrat mb-2 text-primary">ビジネス系ポジション</h4>
                <ul className="space-y-1 font-open-sans text-muted-foreground">
                  <li>• AI事業責任者（年収1500万円〜3000万円）</li>
                  <li>• プロダクトマネージャー（年収800万円〜1600万円）</li>
                  <li>• AIコンサルタント（年収900万円〜1800万円）</li>
                  <li>• セールスエンジニア（年収700万円〜1400万円）</li>
                </ul>
              </div>
            </div>

            <div className="text-center mt-6">
              <p className="text-sm font-open-sans text-muted-foreground">
                ※年収は経験・スキルレベル・企業規模により変動します。修了証は履歴書・LinkedIn等でスキル証明として活用可能です。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: プログラムが選ばれる理由 */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold font-montserrat mb-4">
              他のAIスクールとは一線を画す、AI戦略大学だけの5つの強み
            </h2>
            <p className="text-lg text-muted-foreground font-open-sans">
              なぜ多くの受講生が理想のキャリアを実現できるのか
            </p>
          </div>

          <div className="mb-16 bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg p-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold font-montserrat mb-4">他のAIスクールとの決定的な違い</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white/70 rounded-lg p-6">
                <h4 className="font-bold font-montserrat mb-3 text-primary flex items-center">
                  <Target className="h-5 w-5 mr-2" />
                  一般的なAIスクール
                </h4>
                <ul className="space-y-2 text-sm text-muted-foreground font-open-sans">
                  <li>• プログラミングや技術習得が中心</li>
                  <li>• 学習で終わり、実践的な成果物なし</li>
                  <li>• 転職支援は求人紹介のみ</li>
                  <li>• 修了後のフォローアップなし</li>
                  <li>• 経営視点での戦略立案は学べない</li>
                </ul>
              </div>
              <div className="bg-primary/10 rounded-lg p-6 border-2 border-primary">
                <h4 className="font-bold font-montserrat mb-3 text-primary flex items-center">
                  <Award className="h-5 w-5 mr-2" />
                  AI戦略大学
                </h4>
                <ul className="space-y-2 text-sm text-foreground font-open-sans">
                  <li>• 経営戦略とAI活用の統合アプローチ</li>
                  <li>• 実績証明となるポートフォリオ完成</li>
                  <li>• 転職・独立・昇進まで包括的支援</li>
                  <li>• 修了後も継続的なキャリアサポート</li>
                  <li>• 現役CAIO/コンサルタントが直接指導</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 max-w-7xl mx-auto mb-16">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-montserrat text-sm">
                  机上の空論で終わらない、
                  <br />
                  超実践的カリキュラム
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-open-sans text-xs">
                  毎回のアウトプットを通じて、最終的にあなたの「実力証明書」となるAI戦略ポートフォリオを完成させます。
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-montserrat text-sm">
                  現役CAIO/AIコンサルタント
                  <br />
                  による直接指導
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-open-sans text-xs">
                  現場の第一線で活躍する講師陣が、あなたの課題に直接フィードバック。陳腐化しない「生きた知見」が得られます。
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                  <TrendingUp className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-montserrat text-sm">
                  転職・独立・昇進まで
                  <br />
                  包括的キャリアサポート
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-open-sans text-xs">
                  修了証とポートフォリオを活用した転職支援、独立コンサルティング、社内昇進サポートまで、あなたのキャリア目標実現を徹底支援。
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-montserrat text-sm">
                  学びで終わらせない、
                  <br />
                  成果実現まで伴走
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-open-sans text-xs">
                  ポートフォリオの添削からキャリア相談、業界ネットワーキングまで。理想のキャリアプラン実現を最後まで支援します。
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                  <Brain className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-montserrat text-sm">
                  修了証による
                  <br />
                  確実なスキル証明
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-open-sans text-xs">
                  履歴書・LinkedIn・職務経歴書に記載可能な公式修了証で、あなたのAI戦略スキルを客観的に証明できます。
                </CardDescription>
              </CardContent>
            </Card>
          </div>

          <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg p-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold font-montserrat mb-4">AI戦略大学だけの充実転職・キャリアサポート</h3>
              <p className="text-muted-foreground font-open-sans">修了後も続く、あなたの成功を支える包括的支援体制</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h4 className="font-bold font-montserrat mb-3">転職・昇進支援</h4>
                <ul className="text-sm text-muted-foreground font-open-sans text-left space-y-1">
                  <li>• 修了証を活用した面接対策</li>
                  <li>• ポートフォリオ添削・ブラッシュアップ</li>
                  <li>• 職務経歴書の戦略的作成支援</li>
                  <li>• AI関連企業への推薦・紹介</li>
                  <li>• 年収交渉のアドバイス</li>
                </ul>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h4 className="font-bold font-montserrat mb-3">独立・起業支援</h4>
                <ul className="text-sm text-muted-foreground font-open-sans text-left space-y-1">
                  <li>• AIコンサルタント独立準備</li>
                  <li>• 案件獲得ノウハウの伝授</li>
                  <li>• 事業計画策定サポート</li>
                  <li>• クライアント開拓支援</li>
                  <li>• 料金設定・契約書作成指導</li>
                </ul>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="h-8 w-8 text-primary" />
                </div>
                <h4 className="font-bold font-montserrat mb-3">継続的メンタリング</h4>
                <ul className="text-sm text-muted-foreground font-open-sans text-left space-y-1">
                  <li>• 修了後も続く専門家相談</li>
                  <li>• 最新AI業界動向の共有</li>
                  <li>• 卒業生ネットワーキング</li>
                  <li>• キャリアプラン定期見直し</li>
                  <li>• 案件・求人情報の優先提供</li>
                </ul>
              </div>
            </div>

            <div className="bg-white/70 rounded-lg p-6">
              <div className="text-center mb-4">
                <h4 className="font-bold font-montserrat text-primary">転職・キャリアサポート実績</h4>
              </div>
              <div className="grid md:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary font-montserrat">95%</div>
                  <div className="text-sm text-muted-foreground font-open-sans">キャリア目標達成率</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary font-montserrat">87%</div>
                  <div className="text-sm text-muted-foreground font-open-sans">転職・昇進成功率</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary font-montserrat">23%</div>
                  <div className="text-sm text-muted-foreground font-open-sans">独立・起業成功率</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary font-montserrat">98%</div>
                  <div className="text-sm text-muted-foreground font-open-sans">修了証活用率</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: カリキュラム詳細 */}
      <section className="py-16 bg-muted" id="curriculum">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold font-montserrat mb-4">
              6ヶ月で未経験からAI戦略家へ。勝利の方程式を学ぶ全12ステップ
            </h2>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <Card>
                <CardHeader>
                  <Badge className="w-fit mb-2">Phase 1</Badge>
                  <CardTitle className="font-montserrat">基礎戦略編</CardTitle>
                  <CardDescription>1〜4週目</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="font-open-sans">AIと経営の全体像を掴む</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Badge className="w-fit mb-2">Phase 2</Badge>
                  <CardTitle className="font-montserrat">組織実装編</CardTitle>
                  <CardDescription>5〜8週目</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="font-open-sans">人を動かし、プロジェクトを推進する</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Badge className="w-fit mb-2">Phase 3</Badge>
                  <CardTitle className="font-montserrat">事業変革編</CardTitle>
                  <CardDescription>9〜12週目</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="font-open-sans">AIで新たな価値を創造する</p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-primary text-primary-foreground">
              <CardHeader>
                <CardTitle className="text-2xl font-montserrat text-center">
                  あなたの市場価値を雄弁に物語る、AI戦略提案ポートフォリオ
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2 font-montserrat">ポートフォリオ内容</h4>
                    <ul className="space-y-2 font-open-sans">
                      <li>• 課題分析レポート</li>
                      <li>• AI戦略立案書</li>
                      <li>• ROI試算書</li>
                      <li>• 実行計画書</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 font-montserrat">活用シーン</h4>
                    <ul className="space-y-2 font-open-sans">
                      <li>• 転職面接での実績証明</li>
                      <li>• 社内昇進の提案資料</li>
                      <li>• 独立時の営業ツール</li>
                      <li>• 案件獲得の信頼材料</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Section 5: 卒業生の声 */}
      <section className="py-16" id="testimonials">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold font-montserrat mb-4">AIを武器に、理想のキャリアを掴んだ修了生たち</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card>
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-bold font-sans">田中 健太郎さん</CardTitle>
                    <CardDescription className="font-sans">35歳・男性</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-sm font-sans mb-4 leading-relaxed">
                  「修了証を武器に大手コンサルファームへの転職に成功。AI戦略コンサルタントとして、年収が大幅にアップしました。ポートフォリオが面接で高く評価されました。」
                </p>
                <Badge variant="secondary" className="font-sans text-xs">
                  事業会社の企画職 → 外資系コンサルファームへ転職成功
                </Badge>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-bold font-sans">佐藤 美咲さん</CardTitle>
                    <CardDescription className="font-sans">29歳・女性</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-sm font-sans mb-4 leading-relaxed">
                  「修了証とポートフォリオを活用してAIコンサルタントとして独立。企業のAI導入支援で安定した収入を得られるようになり、理想の働き方を実現できました。」
                </p>
                <Badge variant="secondary" className="font-sans text-xs">
                  営業職 → AIコンサルタントとして独立成功
                </Badge>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-bold font-sans">山田 雄一さん</CardTitle>
                    <CardDescription className="font-sans">42歳・男性</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-sm font-sans mb-4 leading-relaxed">
                  「学んだ戦略を自社に提案し、新設されたAI推進部門の部長に昇進。責任ある立場で会社の変革を主導でき、やりがいと収入の両方を手に入れました。」
                </p>
                <Badge variant="secondary" className="font-sans text-xs">
                  中間管理職 → AI推進部門長へ昇進
                </Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Section 6: サポート体制 */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold font-montserrat mb-4">
              挫折させない。あなたの挑戦をゴールまで導く万全のサポート
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              { icon: BookOpen, title: "全12回のライブ講義", desc: "無期限アーカイブ視聴" },
              { icon: MessageSquare, title: "現役講師によるレビュー", desc: "課題・ポートフォリオ添削" },
              { icon: Users, title: "1on1キャリアメンタリング", desc: "月1回の個別相談" },
              { icon: MessageSquare, title: "専用コミュニティ", desc: "受講生・卒業生限定Slack" },
              { icon: TrendingUp, title: "最新トレンドレポート", desc: "AI業界動向を定期配信" },
              { icon: Award, title: "デジタル修了証", desc: "LinkedIn等で実績証明" },
            ].map((support, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                    <support.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg font-montserrat">{support.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="font-open-sans">{support.desc}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: 料金プラン */}
      <section className="py-16" id="pricing">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold font-montserrat mb-4">あなたの目的に合わせて選べる3つのプラン</h2>
            <p className="text-lg text-muted-foreground font-open-sans mb-8">2つのコースから選択可能</p>
          </div>

          <div className="flex justify-center mb-8">
            <div className="bg-muted p-1 rounded-lg">
              <Button
                variant={activeTab === "caio" ? "default" : "ghost"}
                className="mr-1"
                onClick={() => setActiveTab("caio")}
              >
                CAIOコース
              </Button>
              <Button variant={activeTab === "vibe" ? "default" : "ghost"} onClick={() => setActiveTab("vibe")}>
                Vibe Codingコース
              </Button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="font-montserrat">ベーシックプラン</CardTitle>
                <CardDescription>基礎から学びたい方向け</CardDescription>
                <div className="text-3xl font-bold font-montserrat mt-4">¥98,000</div>
                <p className="text-sm text-muted-foreground">24回分割可能</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 font-open-sans">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    全12回ライブ講義
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    アーカイブ視聴
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    講義資料
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    専用コミュニティ
                  </li>
                </ul>
                <Button className="w-full mt-6 bg-transparent" variant="outline">
                  プランを選択
                </Button>
              </CardContent>
            </Card>

            <Card className="border-primary border-2 relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-accent text-accent-foreground">一番人気！</Badge>
              </div>
              <CardHeader>
                <CardTitle className="font-montserrat">スタンダードプラン</CardTitle>
                <CardDescription>ポートフォリオ完成までサポート</CardDescription>
                <div className="text-3xl font-bold font-montserrat mt-4">¥298,000</div>
                <p className="text-sm text-muted-foreground">24回分割可能</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 font-open-sans">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    全12回ライブ講義
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    アーカイブ視聴
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    講義資料
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    専用コミュニティ
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    ポートフォリオレビュー
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    修了証発行
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    キャリア相談（月1回）
                  </li>
                </ul>
                <Button className="w-full mt-6">プランを選択</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-montserrat">プレミアムプラン</CardTitle>
                <CardDescription>徹底的な個別指導とキャリア支援</CardDescription>
                <div className="text-3xl font-bold font-montserrat mt-4">¥498,000</div>
                <p className="text-sm text-muted-foreground">24回分割可能</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 font-open-sans">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    全12回ライブ講義
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    アーカイブ視聴
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    講義資料
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    専用コミュニティ
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    ポートフォリオレビュー
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    修了証発行
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    1on1メンタリング（月2回）
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    キャリア相談（無制限）
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    転職・独立支援
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    企業紹介・案件紹介
                  </li>
                </ul>
                <Button className="w-full mt-6 bg-transparent" variant="outline">
                  プランを選択
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12 bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg p-8">
            <h3 className="text-2xl font-bold font-montserrat mb-4">まずは無料でキャリア相談</h3>
            <p className="text-lg text-muted-foreground font-open-sans mb-6">
              あなたに最適なプランとキャリアパスを無料でご提案します
            </p>
            <Button size="lg" className="text-lg px-8 py-4">
              まずは無料カウンセリングへ
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <p className="text-sm text-muted-foreground mt-4 font-open-sans">所要時間：30分 | オンライン対応</p>
          </div>

          <div className="text-center mt-8">
            <p className="text-sm text-muted-foreground font-open-sans">
              期間限定の早期割引キャンペーン実施中 | 24回までの分割払い対応
            </p>
          </div>
        </div>
      </section>

      {/* Section 8: FAQ */}
      <section className="py-16 bg-muted" id="faq">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold font-montserrat mb-4">よくある質問</h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {[
              {
                q: "プログラミング経験がない文系ですが、ついていけますか？",
                a: "はい、大丈夫です。本プログラムは技術的な実装ではなく、AI戦略の立案と推進に焦点を当てています。文系出身の受講生も多数活躍されています。",
              },
              {
                q: "仕事や家庭と両立できるか不安です。",
                a: "隔週金曜日の夜1時間のライブ講義と、アーカイブ視聴で柔軟に学習できます。多くの受講生が働きながら修了されています。",
              },
              {
                q: "卒業後の転職・独立支援はありますか？",
                a: "プレミアムプランでは専任のキャリアアドバイザーが転職・独立をサポートします。ポートフォリオを活用した実践的な支援を行います。",
              },
              {
                q: "どのような方が受講されていますか？",
                a: "経営企画、事業開発、DX推進担当者、コンサルタント志望の方など、幅広い業界・職種の方が受講されています。",
              },
              {
                q: "受講料の分割払いは可能ですか？",
                a: "はい、最大24回までの分割払いに対応しています。詳細は無料カウンセリングでご相談ください。",
              },
            ].map((faq, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg font-montserrat">{faq.q}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-open-sans text-muted-foreground">{faq.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9: 最後のCTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-center mb-8">
              <div className="w-24 h-24 bg-primary-foreground/10 rounded-full flex items-center justify-center">
                <Brain className="h-12 w-12 text-primary-foreground" />
              </div>
            </div>

            <h2 className="text-4xl font-bold font-montserrat mb-6">次は、あなたがAIで未来を切り拓く番です。</h2>
            <p className="text-xl mb-8 font-open-sans opacity-90">私たちと一緒に、新しいキャリアの扉を開きましょう。</p>

            <Button size="lg" variant="secondary" className="text-lg px-8 py-4">
              まずは無料カウンセリングへ
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <p className="text-sm mt-3 opacity-75">あなたのAIキャリアプランを無料で診断します</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-background border-t border-border">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Brain className="h-6 w-6 text-primary" />
                <span className="font-bold font-montserrat">AI戦略大学</span>
              </div>
              <p className="text-sm text-muted-foreground font-open-sans">Chief AI Officer School Program</p>
            </div>

            <div>
              <h4 className="font-semibold mb-4 font-montserrat">プログラム</h4>
              <ul className="space-y-2 text-sm text-muted-foreground font-open-sans">
                <li>
                  <a href="#curriculum" className="hover:text-primary transition-colors">
                    カリキュラム詳細
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-primary transition-colors">
                    料金プラン
                  </a>
                </li>
                <li>
                  <a href="#testimonials" className="hover:text-primary transition-colors">
                    受講生の声
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 font-montserrat">サポート</h4>
              <ul className="space-y-2 text-sm text-muted-foreground font-open-sans">
                <li>
                  <a href="#faq" className="hover:text-primary transition-colors">
                    よくある質問
                  </a>
                </li>
                <li>お問い合わせ</li>
                <li>利用規約</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 font-montserrat">運営</h4>
              <p className="text-sm text-muted-foreground font-open-sans">一般社団法人Japan Chief AI Officer Program</p>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center">
            <p className="text-sm text-muted-foreground font-open-sans">© 2025 AI戦略大学. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
