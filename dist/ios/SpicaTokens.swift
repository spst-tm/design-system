// SPICA — generated from tokens/tokens.json by scripts/build.mjs. Do not edit.
// アプリは基本ダーク専用（.preferredColorScheme(.dark)）。ライトの値も持っているので Web と揃えたいときに使える。
import SwiftUI
import UIKit

extension Color {
    init(hex: UInt32) {
        self.init(.sRGB, red: Double((hex >> 16) & 0xFF) / 255, green: Double((hex >> 8) & 0xFF) / 255, blue: Double(hex & 0xFF) / 255)
    }
    init(light: UInt32, dark: UInt32) {
        self.init(UIColor { $0.userInterfaceStyle == .dark ? UIColor(Color(hex: dark)) : UIColor(Color(hex: light)) })
    }
    /// 半透明の色（線・面・ガラス）。(r, g, b, alpha)
    init(light: (Double, Double, Double, Double), dark: (Double, Double, Double, Double)) {
        func ui(_ c: (Double, Double, Double, Double)) -> UIColor { UIColor(red: c.0 / 255, green: c.1 / 255, blue: c.2 / 255, alpha: c.3) }
        self.init(UIColor { $0.userInterfaceStyle == .dark ? ui(dark) : ui(light) })
    }
}

enum Spica {
  enum Colors {
    /// ページの地。白／漆黒。色は意味があるときだけ載せる（Be Precise）。
    static let bg100 = Color(light: 0xFFFFFF, dark: 0x0A0B0F)
    /// サイドバー・セクションの切り替えなど、地をわずかに分けたい面。
    static let bg200 = Color(light: 0xF9FAFB, dark: 0x101218)
    /// カード・モーダル・入力欄など持ち上がった面。ライトは影とリングで、ダークは明度で浮かせる。
    static let surface = Color(light: 0xFFFFFF, dark: 0x16181F)
    /// ニュートラルな地（ボタン・タグ・行のホバー）。半透明なので、白・グレー・ガラス・グラデーションのどの面に載せても同じ「一段沈んだ」見え方になる。
    static let fillSubtle = Color(light: (11, 13, 18, 0.04), dark: (255, 255, 255, 0.05))
    /// 押下中・選択中のニュートラルな地。半透明。
    static let fillStrong = Color(light: (11, 13, 18, 0.08), dark: (255, 255, 255, 0.1))
    /// 本文・見出し。どの面の上でも 14:1 以上。
    static let fg = Color(light: 0x0B0D12, dark: 0xECEEF3)
    /// 補足テキスト・ラベル・プレースホルダー（4.5:1 以上。薄すぎて読めない灰色は作らない＝Design for Everyone）。
    static let fgMuted = Color(light: 0x5A6070, dark: 0x9AA1B0)
    /// 装飾的なヘアライン。半透明なので面の色になじむ。情報を担わせない。
    static let line = Color(light: (11, 13, 18, 0.08), dark: (255, 255, 255, 0.08))
    /// 入力欄・チェックボックスなど操作できる要素の枠線（3:1 以上＝押せることが見える）。
    static let lineStrong = Color(light: 0x8A91A0, dark: 0x646B7A)
    /// スピカブルー。主アクション・リンク・選択状態。1 画面の主役は 1 つ。
    static let primary = Color(light: 0x1F5CFF, dark: 0x6F9BFF)
    /// primary のホバー・押下。
    static let primaryHover = Color(light: 0x1A4FD9, dark: 0x8FB1FF)
    /// primary を地にしたときの文字・アイコン。
    static let onPrimary = Color(light: 0xFFFFFF, dark: 0x0A0B0F)
    /// 選択行・情報バナーなど primary の淡い地。上には fg を載せる。
    static let primaryWash = Color(light: 0xEEF3FF, dark: 0x101A33)
    /// 反転面。モノクロの強いボタン、ツールチップ、トースト。
    static let inverse = Color(light: 0x0B0D12, dark: 0xECEEF3)
    /// inverse の上の文字・アイコン。
    static let onInverse = Color(light: 0xFFFFFF, dark: 0x0A0B0F)
    /// エラー・削除などの破壊的操作。色だけで伝えず、文言かアイコンを必ず添える。
    static let danger = Color(light: 0xC42B1C, dark: 0xFF7A6E)
    /// danger を地にしたときの文字。
    static let onDanger = Color(light: 0xFFFFFF, dark: 0x0A0B0F)
    /// エラーバナー・入力エラーの淡い地。
    static let dangerWash = Color(light: 0xFDF0EE, dark: 0x2A1210)
    /// 完了・保存済み。達成の瞬間の色。
    static let success = Color(light: 0x16794A, dark: 0x4CC38A)
    /// 成功バナーの淡い地。
    static let successWash = Color(light: 0xECF7F1, dark: 0x0F2219)
    /// 注意。取り消せるが確認が要る状態。
    static let warning = Color(light: 0x9A5B00, dark: 0xF0B54A)
    /// 注意バナーの淡い地。
    static let warningWash = Color(light: 0xFDF5E6, dark: 0x261C09)
    /// キーボードフォーカスのリング（2px、要素から 2px 離す）。
    static let focus = Color(light: 0x1F5CFF, dark: 0x6F9BFF)
    /// ガラスの面。ヘッダー・タブバー・メニュー・トーストなど、内容の上に浮く層だけに使う。必ず backdrop-filter（--glass-blur）と組み合わせる。
    static let glass = Color(light: (255, 255, 255, 0.64), dark: (22, 24, 31, 0.56))
    /// 文字の多いガラス面（メニュー・ダイアログ）。背景が透けすぎて読みにくくならない濃さ。
    static let glassStrong = Color(light: (255, 255, 255, 0.82), dark: (22, 24, 31, 0.78))
    /// ガラスの縁の光（上辺の 1px のハイライト）。
    static let glassEdge = Color(light: (255, 255, 255, 0.8), dark: (255, 255, 255, 0.1))
    /// ガラスの輪郭線。
    static let glassLine = Color(light: (11, 13, 18, 0.08), dark: (255, 255, 255, 0.08))
    /// モーダル・シートの背後を覆う幕。
    static let scrim = Color(light: (10, 10, 11, 0.4), dark: (0, 0, 0, 0.6))
    /// Spica Glow の始点（青）。真珠星の青白い光。AI と「達成の瞬間」にだけ使う。
    static let glow1 = Color(light: 0x3D6BFF, dark: 0x5C86FF)
    /// Spica Glow の中間（シアン）。
    static let glow2 = Color(light: 0x12A8D8, dark: 0x3CC4EE)
    /// Spica Glow の終点（ミント）。UI の光は青〜ミントにとどめ、紫は表現色（spark-violet）に任せる。
    static let glow3 = Color(light: 0x2FC48A, dark: 0x4FD9A0)
  }
  enum Expressive {
    static let sparkRed = Color(hex: 0xFF3B2F)
    static let onSparkRed = Color(hex: 0x0A0A0B)
    static let sparkOrange = Color(hex: 0xFF7A00)
    static let onSparkOrange = Color(hex: 0x0A0A0B)
    static let sparkYellow = Color(hex: 0xFFD60A)
    static let onSparkYellow = Color(hex: 0x0A0A0B)
    static let sparkLime = Color(hex: 0xA3E635)
    static let onSparkLime = Color(hex: 0x0A0A0B)
    static let sparkGreen = Color(hex: 0x00C16A)
    static let onSparkGreen = Color(hex: 0x0A0A0B)
    static let sparkCyan = Color(hex: 0x00C2FF)
    static let onSparkCyan = Color(hex: 0x0A0A0B)
    static let sparkBlue = Color(hex: 0x1F5CFF)
    static let onSparkBlue = Color(hex: 0xFFFFFF)
    static let sparkViolet = Color(hex: 0x7B3CFF)
    static let onSparkViolet = Color(hex: 0xFFFFFF)
    static let sparkPink = Color(hex: 0xFF3D9A)
    static let onSparkPink = Color(hex: 0x0A0A0B)
  }
  enum Space {
    static let s1: CGFloat = 4
    static let s2: CGFloat = 8
    static let s3: CGFloat = 12
    static let s4: CGFloat = 16
    static let s5: CGFloat = 20
    static let s6: CGFloat = 24
    static let s8: CGFloat = 32
    static let s12: CGFloat = 48
    static let s16: CGFloat = 64
    static let s24: CGFloat = 96
  }
  enum Radius {
    static let rxs: CGFloat = 4
    static let rsm: CGFloat = 6
    static let rmd: CGFloat = 10
    static let rlg: CGFloat = 14
    static let rxl: CGFloat = 20
    static let rfull: CGFloat = 9999
  }
  enum Duration {
    static let instant: Double = 0.08
    static let fast: Double = 0.12
    static let base: Double = 0.2
    static let slow: Double = 0.32
    static let slower: Double = 0.48
      static let springResponse: Double = 0.35
      static let springDamping: Double = 0.62
  }
  enum Typography {
    static let display = Font.custom("Gen Interface JP Display", size: 56).weight(.heavy)
    static let headline = Font.custom("Gen Interface JP Display", size: 36).weight(.heavy)
    static let title = Font.custom("Gen Interface JP", size: 24).weight(.bold)
    static let heading = Font.custom("Gen Interface JP", size: 18).weight(.bold)
    static let body = Font.custom("Gen Interface JP", size: 16).weight(.regular)
    static let bodySm = Font.custom("Gen Interface JP", size: 14).weight(.regular)
    static let label = Font.custom("Gen Interface JP", size: 14).weight(.bold)
    static let caption = Font.custom("Gen Interface JP", size: 12).weight(.regular)
  }
}
